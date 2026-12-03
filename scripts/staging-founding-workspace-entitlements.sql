-- Reviewed one-off for a staging database that already has founding plan v1/v2.
-- Do not run this from CI or against production.
-- staging-founding-plan apply refuses those rows with FOUNDING_PLAN_TAKEOVER_REJECTED
-- until this update replaces the retired Brand Studio features.
begin;

update kxra.plan_versions
set commercial_copy = '{"summary":"KXRA group workspace"}'::jsonb
where id in (
  'f0010000-0000-4000-8000-000000000002',
  'f0010000-0000-4000-8000-000000000003'
);

delete from kxra.plan_features
where plan_version_id in (
  'f0010000-0000-4000-8000-000000000002',
  'f0010000-0000-4000-8000-000000000003'
)
and feature_key in ('brand-studio.access', 'brand.generate', 'brand.export');

insert into kxra.plan_features(
  plan_version_id, tool_version_id, feature_key, quantity_limit, usage_window
)
select version.id, null, feature.key, null, 'NONE'
from (values
  ('f0010000-0000-4000-8000-000000000002'::uuid),
  ('f0010000-0000-4000-8000-000000000003'::uuid)
) as version(id)
cross join (values
  ('workspace.access'),
  ('workspace.rooms'),
  ('workspace.agents'),
  ('workspace.files')
) as feature(key)
on conflict (plan_version_id, feature_key) do nothing;

commit;
