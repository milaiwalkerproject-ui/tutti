-- A state on every listing, and regions for Oregon, Washington, Nevada and Arizona.
--
-- Milai, 2026-12-15: grow along the West Coast; Oregon and Washington need a state on
-- each listing first. Milai, 2026-12-29: add 200 more listings, "expand the area if
-- needed". NOT applied to the live database until Milai says so (branch listings/expand-200).
--
-- Every listing already saved is in California, so the new column fills itself in with
-- 'CA' and nothing else about those rows changes. A listing's state must fit its region.
-- New regions are saved as listing_status 'in_review' until Milai launches each one.
--
-- Append-only: a new column, two named CHECKs, and the read view re-created with "state"
-- added as its last column (so `create or replace` keeps grants and RLS behaviour).

begin;

alter table public.organizations
  add column state text not null default 'CA';

alter table public.organizations
  drop constraint organizations_metro_check;

alter table public.organizations
  add constraint organizations_metro_check
  check (metro in (
    'Greater Los Angeles',
    'Orange County',
    'San Diego County',
    'Ventura County',
    'Kern County',
    'Inland Empire',
    'Central Coast',
    'Coachella Valley',
    'High Desert',
    'San Joaquin Valley',
    'San Francisco Bay Area',
    'Sacramento Region',
    'North State',
    'Portland Area',
    'Willamette Valley',
    'Southern Oregon',
    'Central and Eastern Oregon',
    'Oregon Coast',
    'Seattle Area',
    'South Sound',
    'Northwest Washington',
    'Olympic Peninsula',
    'Southwest Washington',
    'Central Washington',
    'Eastern Washington',
    'Las Vegas Area',
    'Northern Nevada',
    'Phoenix Area',
    'Southern Arizona',
    'Northern Arizona'
  ));

alter table public.organizations
  add constraint organizations_state_fits_region
  check (state = case
    when metro in ('Portland Area', 'Willamette Valley', 'Southern Oregon', 'Central and Eastern Oregon', 'Oregon Coast') then 'OR'
    when metro in ('Seattle Area', 'South Sound', 'Northwest Washington', 'Olympic Peninsula', 'Southwest Washington', 'Central Washington', 'Eastern Washington') then 'WA'
    when metro in ('Las Vegas Area', 'Northern Nevada') then 'NV'
    when metro in ('Phoenix Area', 'Southern Arizona', 'Northern Arizona') then 'AZ'
    else 'CA' end);

comment on column public.organizations.state is
  'Two-letter state. Must fit the region (organizations_state_fits_region).';
comment on column public.organizations.metro is
  'Region within the listing''s state. Closed list — out-of-scope data cannot be inserted. Southern California regions are live; listings elsewhere stay in_review until their region launches.';

create or replace view public.org_listings
  with (security_invoker = true)
as
select
  o.id,
  o.name,
  o.type,
  o.lat,
  o.lng,
  o.area,
  o.metro,
  o.website,
  o.apply_url                                   as "applyUrl",
  o.blurb,
  o.season,
  to_jsonb(o.ages)                              as ages,
  coalesce(to_jsonb(o.instruments), '[]'::jsonb) as instruments,
  o.rehearsal,
  o.commitment,
  o.financial_aid                               as "financialAid",
  o.tuition,
  o.good_fit                                    as "goodFit",
  o.reviews,

  -- ensembles, ordered for display
  coalesce((
    select jsonb_agg(jsonb_build_object(
             'name',  e.name,
             'level', e.level,
             'ages',  to_jsonb(e.ages),
             'desc',  e."desc"
           ) order by e.position, e.id)
    from public.ensembles e
    where e.org_id = o.id
  ), '[]'::jsonb)                               as ensembles,

  -- performances, soonest first
  coalesce((
    select jsonb_agg(jsonb_build_object(
             'date',    to_char(p.date, 'YYYY-MM-DD'),
             'title',   p.title,
             'venue',   p.venue,
             'program', p.program,
             'from',    p."from",
             'source',  p.source
           ) order by p.date, p.id)
    from public.performances p
    where p.org_id = o.id
  ), '[]'::jsonb)                               as performances,

  -- auditions, in curated order; opensOn / closesOn only when set
  coalesce((
    select jsonb_agg(
             jsonb_build_object(
               'level',       a.level,
               'instruments', a.instruments,
               'window',      a."window",
               'status',      a.status,
               'ages',        to_jsonb(a.ages),
               'note',        a.note,
               'source',      a.source
             )
             || case when a.opens_on is null then '{}'::jsonb
                     else jsonb_build_object('opensOn', to_char(a.opens_on, 'YYYY-MM-DD')) end
             || case when a.closes_on is null then '{}'::jsonb
                     else jsonb_build_object('closesOn', to_char(a.closes_on, 'YYYY-MM-DD')) end
           order by a.position, a.id)
    from public.auditions a
    where a.org_id = o.id
  ), '[]'::jsonb)                               as auditions,

  -- sources (audit trail)
  coalesce((
    select jsonb_agg(jsonb_build_object(
             'url',         s.url,
             'label',       s.label,
             'retrievedAt', case when s.retrieved_at is null then null
                                 else to_char(s.retrieved_at, 'YYYY-MM-DD') end
           ) order by s.position, s.id)
    from public.org_sources s
    where s.org_id = o.id
  ), '[]'::jsonb)                               as sources,

  case when o.last_verified is null then null
       else to_char(o.last_verified, 'YYYY-MM-DD') end as "lastVerified",
  o.listing_status                              as "listingStatus",
  o.provenance_type                             as "provenanceType",
  o.submitted_by                                as "submittedBy",
  o.state
from public.organizations o
where o.listing_status = 'published';

commit;
