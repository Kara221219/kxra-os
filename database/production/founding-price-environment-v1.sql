-- Additive founding price mode. Idempotent. Does not insert prices or keys.
-- Checkout uses LIVE only when the application sets request.kxra.billing_mode
-- to live for that transaction. Every other caller stays on TEST.
begin;

alter table kxra.plan_versions
  add column if not exists price_environment text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'plan_versions_price_environment_check'
      and conrelid = 'kxra.plan_versions'::regclass
  ) then
    alter table kxra.plan_versions
      add constraint plan_versions_price_environment_check
      check (price_environment is null or price_environment in ('TEST','LIVE'));
  end if;
end $$;

update kxra.plan_versions version
set price_environment = reference.environment
from kxra.price_references reference
where reference.plan_version_id = version.id
  and reference.state = 'ACTIVE'
  and version.price_environment is null
  and reference.environment in ('TEST','LIVE');

create or replace function kxra.request_checkout_session(
 p_plan_version_id uuid,
 p_client_request_id uuid
)
returns table(
 intent_id uuid,
 intent_state text,
 provider_customer_id text,
 provider_price_id text,
 idempotency_key text,
 redirect_url text,
 expires_at timestamptz
) language plpgsql security definer set search_path='' as $$
declare
 selected_org uuid=kxra_private.member_org();
 selected_account uuid=auth.uid();
 customer_id text;
 price_id text;
 intent kxra.billing_session_intents;
 expected_hash text;
 billing_environment text;
begin
 if selected_org is null or selected_account is null or not kxra_private.is_owner(selected_org)
  or not kxra_private.private_access_allowed(selected_org) then
  raise exception 'Billing session unavailable' using errcode='42501';
 end if;
 if not exists(select 1 from kxra.organisations o where o.id=selected_org and o.state='ACTIVE' and o.organisation_kind='CUSTOMER') then
  raise exception 'Billing session unavailable';
 end if;
 select c.provider_customer_id into customer_id from kxra.billing_customers c
 where c.org_id=selected_org and c.provider='STRIPE' and c.state='ACTIVE';
 if customer_id is null or customer_id!~'^cus_[A-Za-z0-9]{6,}$' then
  raise exception 'Billing customer unavailable';
 end if;
 billing_environment := case
  when current_setting('request.kxra.billing_mode', true) = 'live' then 'LIVE'
  else 'TEST'
 end;
 select r.provider_price_id into price_id
 from kxra.plan_versions v join kxra.plans p on p.id=v.plan_id
 join kxra.price_references r on r.plan_version_id=v.id
 where v.id=p_plan_version_id and v.state='ACTIVE' and p.state='ACTIVE'
  and r.provider='STRIPE' and r.environment=billing_environment and r.state='ACTIVE'
  and (v.price_environment is null or v.price_environment=billing_environment);
 if price_id is null then raise exception 'Billing price unavailable';end if;
 if exists(select 1 from kxra.billing_subscriptions s where s.org_id=selected_org
  and s.state in ('INCOMPLETE','TRIALING','ACTIVE','PAST_DUE','PAUSED','UNPAID')) then
  raise exception 'Subscription already exists';
 end if;
 expected_hash=encode(sha256(convert_to(concat_ws('|','CHECKOUT',selected_org,p_plan_version_id,customer_id,price_id),'UTF8')),'hex');
 perform pg_advisory_xact_lock(hashtextextended(selected_org::text,17027));
 select * into intent from kxra.billing_session_intents i
 where i.org_id=selected_org and i.session_kind='CHECKOUT' and i.client_request_id=p_client_request_id;
 if intent.id is null then
  select * into intent from kxra.billing_session_intents i
  where i.org_id=selected_org and i.session_kind='CHECKOUT'
   and i.plan_version_id=p_plan_version_id
   and (
    i.state='REQUESTED'
    or (
     i.state='READY'
     and i.expires_at>now()
     and not exists(
      select 1 from kxra.billing_subscriptions s
      where s.org_id=selected_org and s.created_at>=i.created_at
     )
    )
   )
  order by i.created_at desc limit 1;
 end if;
 if intent.id is null then
  insert into kxra.billing_session_intents(
   org_id,requested_by,session_kind,client_request_id,plan_version_id,
   provider_customer_id,provider_price_id,idempotency_key,request_hash
  ) values(
   selected_org,selected_account,'CHECKOUT',p_client_request_id,p_plan_version_id,
   customer_id,price_id,'kxra-checkout-'||gen_random_uuid(),expected_hash
  ) returning * into intent;
 elsif intent.request_hash<>expected_hash or intent.plan_version_id<>p_plan_version_id then
  raise exception 'Billing session replay mismatch';
 end if;
 if intent.state='REQUESTED' and intent.created_at<now()-interval '23 hours' then
  raise exception 'Billing session reconciliation required';
 end if;
 return query select intent.id,intent.state,intent.provider_customer_id,
  intent.provider_price_id,intent.idempotency_key,intent.redirect_url,intent.expires_at;
end $$;

create or replace function kxra_private.record_stripe_billing_session(
 p_intent_id uuid,p_session_kind text,p_provider_session_id text,p_customer_id text,
 p_redirect_url text,p_expires_at timestamptz,p_livemode boolean
) returns text language plpgsql security definer set search_path='' as $$
declare intent kxra.billing_session_intents;
 expected_live boolean;
begin
 expected_live := current_setting('request.kxra.billing_mode', true) = 'live';
 select * into intent from kxra.billing_session_intents i where i.id=p_intent_id for update;
 if intent.id is null or intent.session_kind<>p_session_kind or intent.provider_customer_id<>p_customer_id
  or p_livemode is distinct from expected_live
  or p_expires_at<=now() or p_expires_at>now()+interval '25 hours' then
  raise exception 'Billing provider session unavailable';
 end if;
 if p_session_kind='CHECKOUT' then
  if expected_live and p_provider_session_id!~'^cs_live_[A-Za-z0-9_]{6,}$' then
   raise exception 'Billing provider session unavailable';
  end if;
  if not expected_live and p_provider_session_id!~'^cs_test_[A-Za-z0-9_]{6,}$' then
   raise exception 'Billing provider session unavailable';
  end if;
  if p_redirect_url!~'^https://checkout\.stripe\.com/' then raise exception 'Billing provider redirect unavailable';end if;
 elsif p_session_kind='PORTAL' then
  if p_provider_session_id!~'^bps_[A-Za-z0-9_]{6,}$' then raise exception 'Billing provider session unavailable';end if;
  if p_redirect_url!~'^https://billing\.stripe\.com/' then raise exception 'Billing provider redirect unavailable';end if;
 else raise exception 'Billing provider session unavailable';end if;
 if length(p_redirect_url)>4096 or p_redirect_url~'[[:space:]]' then
  raise exception 'Billing provider redirect unavailable';
 end if;
 if intent.state='READY' then
  if intent.provider_session_id<>p_provider_session_id or intent.redirect_url<>p_redirect_url
   or intent.expires_at<>p_expires_at then raise exception 'Billing provider session replay mismatch';end if;
  return 'READY';
 end if;
 if intent.state<>'REQUESTED' then raise exception 'Billing provider session unavailable';end if;
 update kxra.billing_session_intents set state='READY',provider_session_id=p_provider_session_id,
  redirect_url=p_redirect_url,expires_at=p_expires_at,updated_at=now() where id=intent.id;
 insert into kxra.audit_events(org_id,action,resource_id,metadata)
 values(intent.org_id,'billing.hosted_session_ready',intent.id,
  jsonb_build_object('session_kind',intent.session_kind,'expires_at',p_expires_at,'livemode',p_livemode));
 return 'READY';
end $$;

create or replace function kxra_private.record_stripe_billing_customer(
 p_intent_id uuid,p_provider_customer_id text,p_provider_created_at timestamptz,
 p_livemode boolean
) returns text language plpgsql security definer set search_path='' as $$
declare
 intent kxra.billing_customer_intents;
 existing kxra.billing_customers;
 expected_live boolean;
begin
 expected_live := current_setting('request.kxra.billing_mode', true) = 'live';
 select * into intent from kxra.billing_customer_intents i where i.id=p_intent_id for update;
 if intent.id is null or p_livemode is distinct from expected_live
  or p_provider_customer_id!~'^cus_[A-Za-z0-9]{6,}$'
  or p_provider_created_at is null or p_provider_created_at>now()+interval '5 minutes'
  or p_provider_created_at<intent.created_at-interval '5 minutes' then
  raise exception 'Billing provider customer unavailable';
 end if;
 perform pg_advisory_xact_lock(hashtextextended(intent.org_id::text,17028));
 if intent.state='READY' then
  if intent.provider_customer_id<>p_provider_customer_id
   or intent.provider_created_at<>p_provider_created_at then
   raise exception 'Billing provider customer replay mismatch';
  end if;
  return 'READY';
 end if;
 if intent.state<>'REQUESTED' then raise exception 'Billing provider customer unavailable';end if;
 select * into existing from kxra.billing_customers c
 where c.org_id=intent.org_id and c.provider='STRIPE' for update;
 if existing.id is not null and existing.provider_customer_id<>p_provider_customer_id then
  raise exception 'Billing provider customer scope mismatch';
 end if;
 if existing.id is null then
  insert into kxra.billing_customers(org_id,provider_customer_id,state)
  values(intent.org_id,p_provider_customer_id,'ACTIVE');
 elsif existing.state<>'ACTIVE' then
  raise exception 'Billing provider customer unavailable';
 end if;
 update kxra.billing_customer_intents set state='READY',
  provider_customer_id=p_provider_customer_id,provider_created_at=p_provider_created_at,
  updated_at=now() where id=intent.id;
 insert into kxra.audit_events(org_id,action,resource_id,metadata)
 values(intent.org_id,'billing.customer_linked',intent.id,
  jsonb_build_object('provider','STRIPE','livemode',p_livemode));
 return 'READY';
end $$;

commit;
