-- Production founding plan seed. Do not run this file from CI, staging, or an agent.
-- Apply database/production/founding-price-environment-v1.sql first.
-- Supply the live Stripe price IDs at execution time. This file contains none.
--
-- psql "$KXRA_PRODUCTION_MIGRATOR_DATABASE_URL" \
--   -v monthly_price="$KXRA_STRIPE_MONTHLY_PRICE_ID" \
--   -v annual_price="$KXRA_STRIPE_ANNUAL_PRICE_ID" \
--   -f scripts/production-founding-plan.sql
--
-- Feature keys are the current founding rows. The proposed workspace remap is
-- not applied here.
begin;

do $$
declare
 monthly text := nullif(trim(:'monthly_price'), '');
 annual text := nullif(trim(:'annual_price'), '');
 tool_id uuid;
begin
 if monthly is null or annual is null
  or monthly !~ '^price_[A-Za-z0-9]{8,}$'
  or annual !~ '^price_[A-Za-z0-9]{8,}$'
  or monthly = annual then
  raise exception 'Live founding price IDs are required and must differ';
 end if;
 select tool_version.id into tool_id
 from kxra.tool_versions tool_version
 join kxra.tool_catalogue tool on tool.id = tool_version.tool_id
 where tool.tool_key = 'brand-studio' and tool.state = 'ACTIVE'
   and tool_version.version = 1
 limit 1;
 if tool_id is null then
  raise exception 'Founding plan tool version is missing';
 end if;

 insert into kxra.plans(id, plan_key, name, state)
 values (
  'f0010000-0000-4000-8000-000000000001',
  'founding',
  'KXRA Founding',
  'ACTIVE'
 )
 on conflict (plan_key) do nothing;

 insert into kxra.plan_versions(
  id, plan_id, version, state, currency, amount_minor, billing_interval,
  tax_behavior, provider_price_reference, price_environment, policy_version,
  commercial_copy, effective_at
 ) values
 (
  'f0010000-0000-4000-8000-000000000002',
  'f0010000-0000-4000-8000-000000000001',
  1, 'ACTIVE', 'GBP', 2900, 'MONTH', 'EXCLUSIVE', monthly, 'LIVE', 1,
  '{"audience":"One customer organisation","custom_projects":"Scoped and priced separately","generated_media":"Excluded and separately priced","high_cost_research":"Excluded and separately approved","policy_reference":"ADR-0046","support":"Standard online support"}'::jsonb,
  now()
 ),
 (
  'f0010000-0000-4000-8000-000000000003',
  'f0010000-0000-4000-8000-000000000001',
  2, 'ACTIVE', 'GBP', 29000, 'YEAR', 'EXCLUSIVE', annual, 'LIVE', 1,
  '{"audience":"One customer organisation","custom_projects":"Scoped and priced separately","generated_media":"Excluded and separately priced","high_cost_research":"Excluded and separately approved","policy_reference":"ADR-0046","support":"Standard online support"}'::jsonb,
  now()
 )
 on conflict (plan_id, version) do update
  set provider_price_reference = excluded.provider_price_reference,
      price_environment = 'LIVE',
      state = 'ACTIVE'
  where kxra.plan_versions.provider_price_reference is distinct from excluded.provider_price_reference
     or kxra.plan_versions.price_environment is distinct from 'LIVE';

 insert into kxra.price_references(
  plan_version_id, provider, provider_price_id, environment, state
 ) values
 (
  'f0010000-0000-4000-8000-000000000002', 'STRIPE', monthly, 'LIVE', 'ACTIVE'
 ),
 (
  'f0010000-0000-4000-8000-000000000003', 'STRIPE', annual, 'LIVE', 'ACTIVE'
 )
 on conflict (provider_price_id) do update
  set environment = 'LIVE', state = 'ACTIVE'
  where kxra.price_references.environment is distinct from 'LIVE'
     or kxra.price_references.state is distinct from 'ACTIVE';

 insert into kxra.plan_features(
  plan_version_id, tool_version_id, feature_key, quantity_limit, usage_window
 )
 select version.id, tool_id, feature.key, feature.quantity_limit, feature.usage_window
 from (values
  ('f0010000-0000-4000-8000-000000000002'::uuid),
  ('f0010000-0000-4000-8000-000000000003'::uuid)
 ) as version(id)
 cross join (values
  ('brand-studio.access', null::bigint, 'NONE'),
  ('brand.generate', 120::bigint, 'MONTH'),
  ('brand.export', 120::bigint, 'MONTH')
 ) as feature(key, quantity_limit, usage_window)
 on conflict (plan_version_id, feature_key) do nothing;
end $$;

commit;
