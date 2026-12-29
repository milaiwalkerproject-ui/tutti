# Tutti — Data Schema (Phase 2.1)

The finalized data contract for real Tutti listings. `schema.json` is the machine-checkable version (JSON Schema, Draft 2020-12); this file is the plain-English explainer.

**Decisions this schema encodes** (locked in Phase 2 planning):
- **Scope:** California (Milai, 2026-12-15). Southern California — Bakersfield to San Diego, coast to ~Irvine, ±50 miles (expanded from Greater Los Angeles 2026-07-06) — is live; the rest of the state is being added region by region, saved as `in_review` until Milai launches each region. Each org's `metro` is its **region** (a closed list, table below), so anything outside the scope fails validation — scope creep can't sneak in through the data. Since 2026-12-29 (Milai: "expand the area if needed") a listing can also be in Oregon, Washington, Nevada or Arizona, and carries its `state`.
- **Sourcing:** manual curation now (we draft + cite, you approve), with `provenanceType` and `listingStatus` reserved so self-serve submissions and scrape-then-review plug in later without a schema change.
- **Honesty fallback:** unconfirmed facts render as **"Check their site"** rather than a guessed value.

---

## The one big change from the prototype: verifiable fields

In the prototype every fact was a plain value, with only two states — a value, or `null` (hide). Real data needs a **third state**: *we know this field applies, but we couldn't confirm it.* So the facts a parent acts on are now small objects with a `status`:

| status | meaning | what the UI shows |
|---|---|---|
| `verified` | found and cited | the value (requires `value` + `source`) |
| `unverified` | applies, but unconfirmed | **"Check their site"** (links to the field's own `source` page when curation recorded one, else the org's website) |
| `not_applicable` | the question doesn't apply | hide the row |

Example — a confirmed tuition vs. an unconfirmed one vs. a pro orchestra:

```json
"tuition": { "status": "verified", "value": "$650 / semester", "source": "https://…", "asOf": "2026-06-22" }
"tuition": { "status": "unverified" }
"tuition": { "status": "not_applicable" }   // professional org — no tuition
```

The schema enforces this: a `verified` field **must** carry a `value`, a `source`, **and** an `asOf` date (tightened 2026-07-06 — previously `asOf` was convention only), and an `unverified` field **must not** carry a value (so nobody can smuggle a guess in). This is what lets us drop the blanket "sample data" ribbon for confirmed fields while staying truthful about the gaps.

An `unverified` field may also carry a `source` — not a confirmation, just a **pointer**: the page where a parent can check that fact directly. The UI uses it as the "Check their site" link target instead of the homepage. A pointer must be a page we actually consulted (add it to the org's `sources` audit trail too); never guess a URL. `asOf` stays reserved for confirmed values.

**Which fields are verifiable** (the volatile, parent-facing ones):
`season`, `tuition`, `rehearsal`, `commitment`, `financialAid`, each performance's price (`from`), and each audition's `window`. Everything else is either stable identity (name, location, website, type) or editorial (`blurb`, `goodFit`) and stays a plain value.

> `not_applicable` for `tuition` and `financialAid` is meant **only for professional orgs.** Youth/community/collegiate should use `verified` or `unverified`. (Documented rule — the validator doesn't force it, so it's part of the curation checklist.)

---

## Ratings: absent, not invented

The prototype had fake star ratings. We have **no real aggregated reviews yet**, so the seed dataset leaves `reviews` as `null`. Don't invent ratings, and don't let orgs self-report them. When a real source exists later, it slots into:

```json
"reviews": { "rating": 4.6, "count": 110, "source": "Aggregated parent reviews" }
```

This has two knock-on effects for the **2.3 HTML rebuild** (flagging now so they don't surprise us):
1. The star line on cards/detail must **hide gracefully** when `reviews` is null.
2. The **"Highest rated" sort** has nothing to sort by — either drop that option for now or push unrated orgs to the bottom.

---

## Field reference

**Dataset wrapper**

| field | type | req | notes |
|---|---|---|---|
| `version` | string | ✓ | e.g. `"2.0.0"` |
| `metro` | enum | ✓ | `"Western United States"` (once any listing outside California is added), `"California"` (statewide set, once any listing outside Southern California is added), `"Southern California"` (the original multi-region set) or `"Greater Los Angeles"` (original single-region file) |
| `generatedAt` | date | ✓ | when the file was assembled |
| `organizations` | array | ✓ | the listings |

**Organization**

| field | type | req | notes |
|---|---|---|---|
| `id` | slug | ✓ | lowercase/digits/hyphens, unique |
| `name` | string | ✓ | |
| `type` | enum | ✓ | youth / professional / community / collegiate → drives pin & badge color. Mostly college or graduate students = **collegiate**, never youth (CURATION.md → *Growing the map*) |
| `lat`, `lng` | number | ✓ | for the map pin |
| `area` | string | ✓ | neighborhood label |
| `metro` | enum | ✓ | the org's region — see *Regions* below |
| `state` | enum | | CA / OR / WA / NV / AZ. Left out = California. Must fit the region: the sync script and the database both check |
| `website` | uri | ✓ | the authoritative source we route to |
| `applyUrl` | uri/null | | "Apply" target; falls back to `website` |
| `blurb` | string | ✓ | editorial description |
| `ages` | [min,max] | ✓ | overall org range. `99` = no upper limit: cards say "18 and up", never "18–99" (Milai, 2026-12-29) |
| `ensembles` | array | ✓ | **at least one** |
| `season` | verifiable | | label like "2026–27 Season" |
| `instruments` | enum[] | | Strings/Winds/Brass/Percussion/Harp |
| `rehearsal`, `commitment` | verifiable | | |
| `financialAid` | verifiable bool | | `not_applicable` for pros |
| `tuition` | verifiable | | `not_applicable` for pros |
| `goodFit` | string/null | | editorial "Good fit if…" |
| `reviews` | object/null | | **null until a real source exists** |
| `performances` | array | | see below |
| `auditions` | array | | see below |
| `sources` | array | | pages consulted — the audit trail |
| `lastVerified` | date/null | | |
| `listingStatus` | enum | ✓ | draft / in_review / **published**; only published reaches parents |
| `provenanceType` | enum | ✓ | curated / self_submitted / scraped |
| `submittedBy` | object/null | | populated only for self-serve (Phase 3) |

**Ensemble:** `name`✓, `level`✓ (the 5 levels), `ages`✓, `desc`.
**Performance:** `date`✓, `title`✓, `from`✓ (verifiable number; `value:0` = free), `venue`, `program`, `source`.
**Audition:** `level`✓, `instruments`✓, `window`✓ (verifiable — the most volatile field in the dataset), `status`✓ (open/upcoming/rolling), `opensOn`, `closesOn`, `ages`✓, `note`, `source`.

### Regions (`metro` on each organization)

A closed list, enforced three times: `schema.json`, the sync script (it reads the schema), and the database CHECK (`20261215120000_scope_california.sql`, widened by `20261229120000_state_and_western_regions.sql`).

| region | covers | status |
|---|---|---|
| Greater Los Angeles | LA County outside the High Desert | live |
| Orange County | Orange County | live |
| San Diego County | San Diego County | live |
| Ventura County | Ventura County | live |
| Kern County | Kern County (Bakersfield) | live |
| Inland Empire | Riverside and San Bernardino counties outside the deserts | live |
| Central Coast | Santa Barbara, San Luis Obispo, Monterey, Santa Cruz, San Benito | `in_review` until launched |
| Coachella Valley | the Riverside County desert, Palm Springs to Indio | `in_review` until launched |
| High Desert | Antelope Valley and Victor Valley | `in_review` until launched |
| San Joaquin Valley | Fresno, Tulare, Kings, Madera, Merced, Stanislaus, San Joaquin (Kern keeps its own region) | `in_review` until launched |
| San Francisco Bay Area | the nine Bay Area counties, Sonoma and Napa included | `in_review` until launched |
| Sacramento Region | Sacramento, Yolo, Placer, El Dorado, Sutter, Yuba, Nevada, the Tahoe side | `in_review` until launched |
| North State | everything north of those two: Butte, Shasta, Humboldt, Mendocino and on | `in_review` until launched |
| Portland Area (OR) | Multnomah, Washington, Clackamas, Columbia, Yamhill | `in_review` until launched |
| Willamette Valley (OR) | Marion, Polk, Linn, Benton, Lane | `in_review` until launched |
| Southern Oregon (OR) | Douglas, Josephine, Jackson, Klamath, Lake | `in_review` until launched |
| Central and Eastern Oregon (OR) | Hood River and Deschutes, and everything east of them | `in_review` until launched |
| Oregon Coast (OR) | Clatsop, Tillamook, Lincoln, Coos, Curry | `in_review` until launched |
| Seattle Area (WA) | King, Snohomish | `in_review` until launched |
| South Sound (WA) | Pierce, Thurston | `in_review` until launched |
| Northwest Washington (WA) | Skagit, Whatcom, Island, San Juan | `in_review` until launched |
| Olympic Peninsula (WA) | Kitsap, Mason, Jefferson, Clallam, Grays Harbor, Pacific | `in_review` until launched |
| Southwest Washington (WA) | Clark, Cowlitz, Lewis, Skamania, Wahkiakum | `in_review` until launched |
| Central Washington (WA) | Yakima, Kittitas, Chelan, Douglas, Grant, Okanogan, Klickitat | `in_review` until launched |
| Eastern Washington (WA) | Spokane, the Tri-Cities, Walla Walla, Whitman and the rest of the east | `in_review` until launched |
| Las Vegas Area (NV) | Clark, Nye | `in_review` until launched |
| Northern Nevada (NV) | Reno, Sparks, Carson City, Tahoe's Nevada side, Elko and the rest of the north | `in_review` until launched |
| Phoenix Area (AZ) | Maricopa, Pinal | `in_review` until launched |
| Southern Arizona (AZ) | Pima, Santa Cruz, Cochise, Graham, Greenlee, Yuma | `in_review` until launched |
| Northern Arizona (AZ) | Coconino, Yavapai, Mohave, Navajo, Apache, Gila, La Paz | `in_review` until launched |

**Launching a region** (Milai's call, per `EXPANSION-PLAYBOOK.md` — roughly 15+ verified listings): flip that region's listings to `published` in `data.json`, update the region wording parents see (rail subtitle, page description, quick-location chips), merge, then load with `node scripts/new-orgs-sql.mjs --sync-status`. **Before the first listing outside Southern California goes live**, apply `20261229120000_state_and_western_regions.sql` (it only adds: every live listing becomes `CA`).

### Audition dates — "dates decide" (Phase 5, approved by Milai 2026-10-10)

Until October 2026 the badge on an audition ("Open now", "Upcoming") came straight from the hand-set `status`, and nothing ever expired it — labels set in July still said "Open now" in October. Now the badge is **computed from two optional dates**:

| field | meaning |
|---|---|
| `opensOn` | first day families can apply for this round (`YYYY-MM-DD`) |
| `closesOn` | last day to get in: the application deadline — or, if the deadline is soft (late fee) or there is none, the last day the source says a family can still get in (often the last audition day) |

Both **restate dates from the audition's verified `window`** — same source, same `asOf`. They are only allowed when `window.status` is `verified` (schema check in `scripts/sync-data.mjs` and a database CHECK), and `opensOn` can't be after `closesOn`. Never fill them from a guess, a "usually" or an "each spring".

What the parent sees (today = Pacific time):

| dates | badge |
|---|---|
| today before `opensOn` | **Opens Mar 1** |
| between `opensOn` and `closesOn` | **Open now · until May 1** |
| only `closesOn` known, still ahead | **Apply by May 1** |
| `closesOn` has passed | **Closed for this round** (kept on the board, grouped last, so families see when an orchestra usually auditions) |
| no dates, `status: "rolling"`, window verified within a year | **Year-round** |
| anything else | **Dates: check their site** |

`status` stays in the data (nothing renamed) but only its `rolling` value still shapes the badge. "Open now" filters count both *Open now* and *Apply by* cards.

---

## Rules the validator does **not** enforce (curation checklist)

- `id` is unique across the dataset.
- In every `ages` / `[min,max]` pair, `min <= max`.
- `not_applicable` tuition/aid only on professional orgs.
- `reviews` stays null unless a genuine aggregated source exists.
- Every `verified` value's `source` is a real, public page (the validator checks a source *exists*, not that it's truthful — that's the second check in CURATION.md, then Milai's approval).

---

## What's intentionally **not** here

- **Presets / quick locations** (`PRESETS[]`) are app configuration, not org data — they stay in the app, out of this schema.
- **Accounts, saved state, submissions storage** — those are backend concerns (Phase 3). The `listingStatus` / `provenanceType` / `submittedBy` fields are just the data-shaped hooks so that work fits later.

---

## How this feeds the rest of Phase 2

- **2.2 (seed dataset):** I research each LA org, fill `verified` fields with sources, mark the rest `unverified`, and hand you a `data.json` + a list of the `unverified` fields for your approval. Pros (LA Phil, LACO, Pasadena Symphony) will be mostly verified; youth/community orgs will lean on `unverified` for tuition and audition windows — expected, not a failure.
- **2.3 (externalize):** the HTML fetches `data.json` (as `json.organizations`), and the render code learns three new behaviors: show "Check their site" for `unverified`, hide `not_applicable`, and handle null `reviews`.
