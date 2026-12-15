-- Scope: all of California (Milai, 2026-12-15).
--
-- Southern California's six regions stay exactly as they are. Seven regions are
-- added so listings anywhere else in the state can be saved; they are drafted
-- as listing_status 'in_review' (invisible to parents, RLS) until Milai
-- launches each region. Oregon and Washington are the next step after
-- California and need their own change (a state on each listing) — they are
-- deliberately NOT allowed here.
--
-- Region → counties (also in SCHEMA.md):
--   Central Coast          Santa Barbara, San Luis Obispo, Monterey, Santa Cruz, San Benito
--   Coachella Valley       the Riverside County desert (Palm Springs to Indio)
--   High Desert            Antelope Valley and Victor Valley (north LA / San Bernardino counties)
--   San Joaquin Valley     Fresno, Tulare, Kings, Madera, Merced, Stanislaus, San Joaquin
--                          (Kern keeps its own region)
--   San Francisco Bay Area the nine Bay Area counties, Sonoma and Napa included
--   Sacramento Region      Sacramento, Yolo, Placer, El Dorado, Sutter, Yuba, Nevada, the Tahoe side
--   North State            everything north of those two: Butte, Shasta, Humboldt, Mendocino and on
--
-- Append-only: replaces the named CHECK from 20260706150000_metro_regions.sql
-- with a longer closed list. Nothing else changes.

begin;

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
    'North State'
  ));

comment on column public.organizations.metro is
  'Region within California (Milai, 2026-12-15). Closed list — out-of-scope data cannot be inserted. Southern California regions are live; listings elsewhere stay in_review until their region launches.';

commit;
