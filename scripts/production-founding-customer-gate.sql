-- Production customer terms gate. Do not run this from CI, staging, or an agent.
-- Apply scripts/production-founding-legal.sql and scripts/production-founding-legal-v2.sql first. Idempotent.
-- Contains no Stripe price IDs and no secrets.
begin;

create or replace function kxra_private.attach_founding_customer_terms(target uuid)
returns void
language plpgsql security definer set search_path='' as $$
declare source kxra.legal_documents;
 requirement kxra.legal_document_requirements;
 copied_id uuid;
 copied_sha text;
begin
 if target is null or not exists(
  select 1 from kxra.organisations
  where id=target and organisation_kind='CUSTOMER' and state='ACTIVE')
 then raise exception 'Customer terms unavailable'; end if;
 select * into source from kxra.legal_documents
 where org_id='10000000-0000-4000-8000-000000000001'
  and id='c0470000-0000-4000-8000-000000000011'
  and version=2 and document_type='TERMS' and status='APPROVED';
 if not found then raise exception 'Approved customer terms are not installed'; end if;
 select * into requirement from kxra.legal_document_requirements
 where org_id=source.org_id and document_id=source.id
  and document_version=source.version and document_sha256=source.content_sha256
  and state='ACTIVE' and mandatory and relationship_type='CUSTOMER';
 if not found then raise exception 'Approved customer terms are not installed'; end if;
 select id, content_sha256 into copied_id, copied_sha from kxra.legal_documents
 where org_id=target and document_type=source.document_type
  and audience=source.audience and jurisdiction=source.jurisdiction
  and version=source.version;
 if copied_id is not null and copied_sha is distinct from source.content_sha256
 then raise exception 'Customer terms conflict'; end if;
 if copied_id is null then
  copied_id=gen_random_uuid();
  insert into kxra.legal_documents(
   id,org_id,document_type,audience,jurisdiction,version,title,rendered_content,
   content_sha256,immutable_object_key,status,effective_at,legal_reviewer_reference,
   owner_approval_reference,owner_approved_at,independent_review_reference
  ) values(
   copied_id,target,source.document_type,source.audience,source.jurisdiction,
   source.version,source.title,source.rendered_content,source.content_sha256,
   source.immutable_object_key,'APPROVED',source.effective_at,
   source.legal_reviewer_reference,source.owner_approval_reference,
   source.owner_approved_at,source.independent_review_reference
  );
 end if;
 if not exists(
  select 1 from kxra.legal_document_requirements
  where org_id=target and document_id=copied_id and document_version=source.version
   and document_sha256=source.content_sha256 and state='ACTIVE' and mandatory)
 then
  insert into kxra.legal_document_requirements(
   org_id,relationship_type,plan_scope,document_id,document_version,document_sha256,
   mandatory,state,acceptance_wording,acceptance_wording_version,
   acceptance_wording_sha256,effective_at
  ) values(
   target,'CUSTOMER','founding',copied_id,source.version,source.content_sha256,
   true,'ACTIVE',requirement.acceptance_wording,requirement.acceptance_wording_version,
   requirement.acceptance_wording_sha256,now()
  );
 end if;
end $$;
revoke all on function kxra_private.attach_founding_customer_terms(uuid)
 from public,anon,authenticated;

create or replace function kxra_private.provision_hosted_self_service(p_request uuid,p_name text)
returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid=auth.uid();email text=lower(trim(auth.jwt()->>'email'));
 existing kxra.self_service_workspaces;admission kxra.hosted_signup_admissions;
 o uuid=gen_random_uuid();p uuid=gen_random_uuid();rev integer;
begin
 if not kxra_private.hosted_self_service_open()
  or current_setting('request.kxra.verified_supabase_identity',true) is distinct from 'on'
  or uid is null or coalesce(auth.jwt()->>'email_verified','')<>'true'
  or email is null or email!~'^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
 then raise insufficient_privilege;end if;
 if p_request is null or p_name is null or p_name<>trim(p_name) or length(p_name) not between 2 and 120
 then raise exception 'Invalid workspace request';end if;
 perform pg_advisory_xact_lock(hashtext('self-service:'||uid::text));
 select * into existing from kxra.self_service_workspaces where account_id=uid;
 if found then
  if existing.auth_provider<>'SUPABASE' or existing.requested_name<>p_name or not exists(
   select 1 from kxra.organisation_memberships m join kxra.account_identities a on a.account_id=m.account_id
   join kxra.organisations org on org.id=m.org_id
   where m.account_id=uid and m.org_id=existing.org_id and m.security_role='ORG_ADMIN'
    and m.relationship_type='CUSTOMER' and m.state='ACTIVE' and m.revoked_at is null
    and (m.expires_at is null or m.expires_at>now()) and a.auth_provider='SUPABASE'
    and a.state in ('ONBOARDING','ACTIVE') and org.state='ACTIVE')
  then raise exception 'Workspace request conflicts';end if;
  perform kxra_private.attach_founding_customer_terms(existing.org_id);
  return jsonb_build_object('organisation_id',existing.org_id,'project_id',existing.project_id,'request_id',existing.request_id);
 end if;
 select revision into rev from kxra.hosted_self_service_config where singleton and enabled for share;
 select * into admission from kxra.hosted_signup_admissions
 where auth_user_id=uid and consumed_at is not null and revoked_at is null
  and config_revision=rev and email_digest=encode(sha256(convert_to(email,'UTF8')),'hex') for update;
 if not found or exists(select 1 from kxra.account_identities where account_id=uid)
  or exists(select 1 from kxra.self_service_workspaces where request_id=p_request)
 then raise insufficient_privilege;end if;
 insert into kxra.organisations(id,name,slug,created_provenance)
 values(o,p_name,'customer-'||replace(o::text,'-',''),'{"source":"HOSTED_SELF_SERVICE"}'::jsonb);
 insert into kxra.profiles(user_id,org_id,email_digest,account_state,email_verified_at)
 values(uid,o,encode(sha256(convert_to(email,'UTF8')),'hex'),'ONBOARDING',now());
 insert into kxra.organisation_memberships(org_id,account_id,security_role,relationship_type,state,display_name,grant_source)
 values(o,uid,'ORG_ADMIN','CUSTOMER','ACTIVE','Customer administrator','HOSTED_SELF_SERVICE');
 insert into kxra.projects(id,org_id,code,name,stage,status,next_action)
 values(p,o,'WORKSPACE','First workspace','SETUP','ACTIVE','Complete onboarding and recorded billing');
 insert into kxra.project_memberships(org_id,project_id,user_id,role,active) values(o,p,uid,'contributor',true);
 insert into kxra.user_preferences(user_id,org_id) values(uid,o);
 insert into kxra.onboarding_progress(user_id,org_id) values(uid,o);
 insert into kxra.self_service_workspaces(account_id,org_id,project_id,request_id,requested_name,auth_provider)
 values(uid,o,p,p_request,p_name,'SUPABASE');
 insert into kxra.audit_events(org_id,actor_id,action,resource_id,metadata)
 values(o,uid,'workspace.self_service_hosted',o,jsonb_build_object('request_id',p_request,'admission_id',admission.id,'config_revision',rev));
 perform kxra_private.attach_founding_customer_terms(o);
 return jsonb_build_object('organisation_id',o,'project_id',p,'request_id',p_request);
end $$;

create or replace function kxra.save_founding_business_details(
 p_name text, p_address text, p_country text
) returns void
language plpgsql security definer set search_path='' as $$
declare target uuid=kxra_private.requested_org();
 business_name text=nullif(trim(p_name),'');
 business_address text=nullif(trim(p_address),'');
 business_country text=upper(trim(p_country));
begin
 if auth.uid() is null or not kxra_private.has_active_membership(target)
  or not exists(
   select 1 from kxra.organisation_memberships m
   join kxra.organisations org on org.id=m.org_id
   join kxra.account_identities a on a.account_id=m.account_id
   where m.account_id=auth.uid() and m.org_id=target
    and m.security_role='ORG_ADMIN' and m.relationship_type='CUSTOMER'
    and m.state='ACTIVE' and m.revoked_at is null
    and (m.expires_at is null or m.expires_at>now())
    and org.organisation_kind='CUSTOMER' and org.state='ACTIVE'
    and a.state not in ('SUSPENDED','REVOKED'))
 then raise insufficient_privilege; end if;
 if business_name is null or length(business_name) not between 2 and 200
  or business_name~'[[:cntrl:]]'
  or business_address is null or length(business_address) not between 1 and 240
  or business_address~'[[:cntrl:]]'
  or business_country is null
  or not (business_country=any(string_to_array('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW',' ')))
 then raise exception 'Business details unavailable'; end if;
 update kxra.profiles set company=business_name, updated_at=now()
 where user_id=auth.uid() and org_id=target;
 if not found then raise exception 'Business details unavailable'; end if;
 insert into kxra.audit_events(org_id,actor_id,action,resource_id,metadata)
 values(target,auth.uid(),'founding.business_details',auth.uid(),
  jsonb_build_object('address',business_address,'country',business_country));
end $$;

create or replace function kxra.founding_customer_gate()
returns table(
 business_name text, business_address text, business_country text,
 terms_required boolean, terms_accepted boolean
)
language plpgsql stable security definer set search_path='' as $$
declare target uuid=kxra_private.requested_org();
 details jsonb;
 required boolean;
 employer text;
begin
 if auth.uid() is null or not kxra_private.has_active_membership(target)
 then raise insufficient_privilege; end if;
 select nullif(trim(company),'') into employer from kxra.profiles
 where user_id=auth.uid() and org_id=target;
 select metadata into details from kxra.audit_events
 where org_id=target and action='founding.business_details'
 order by id desc limit 1;
 required=exists(
  select 1 from kxra.legal_document_requirements r
  join kxra.legal_documents d on d.org_id=r.org_id and d.id=r.document_id
   and d.version=r.document_version and d.content_sha256=r.document_sha256
  where r.org_id=target and r.state='ACTIVE' and r.mandatory
   and d.status='APPROVED' and d.document_type='TERMS'
   and (r.relationship_type is null or r.relationship_type='CUSTOMER'));
 business_name=employer;
 business_address=nullif(trim(details->>'address'),'');
 business_country=nullif(trim(details->>'country'),'');
 terms_required=required;
 terms_accepted=required and kxra_private.legal_requirements_satisfied(target);
 return next;
end $$;

revoke all on function kxra.save_founding_business_details(text,text,text),
 kxra.founding_customer_gate() from public,anon;
grant execute on function kxra.save_founding_business_details(text,text,text),
 kxra.founding_customer_gate() to authenticated;

do $$
declare workspace record;
begin
 for workspace in select org_id from kxra.self_service_workspaces loop
  perform kxra_private.attach_founding_customer_terms(workspace.org_id);
 end loop;
end $$;

commit;
