# Tutti — Curation & Publish Workflow (Phase 3.3)

Tutti is **curated only** — you approve every listing. There is no public submission form and
no moderation queue. This is the repeatable way to add, verify, and publish an organization,
and to control exactly what parents see.

The gate is the `listing_status` field on each org:

| status | who sees it | use it for |
|---|---|---|
| `draft` | nobody (RLS hides it) | work in progress |
| `in_review` | nobody (RLS hides it) | finished, awaiting your final check |
| `published` | **parents** | approved and live |

RLS enforces this in the database: the public read API (`org_listings`) and the underlying
tables only ever return `published` rows. A `draft` or `in_review` org cannot leak to parents
even if the UI had a bug.

---

## The honesty rule, restated for curation

A parent-facing fact is shown as a value **only** when it's `verified` with a cited source.
Anything you can't confirm stays `unverified` and renders as **"Check their site."** The
database refuses to store a `verified` fact without a source, or an `unverified` fact that
carries a value — so a guess can't slip through.

`not_applicable` is only for professional orgs (e.g. tuition / financial aid don't apply).

---

## Two ways to curate

Both end at the same tables. Pick per task.

### A. Studio (day-to-day edits) — recommended for single listings

1. `supabase start`, then open Studio at `http://127.0.0.1:54323` (or the hosted dashboard).
2. **Table editor → `organizations`.** Add a row (or edit one). Set `listing_status = 'draft'`
   while you work. `provenance_type` stays `curated`.
3. Add child rows in `ensembles`, `performances`, `auditions`, `org_sources`, each with the
   matching `org_id` and a `position` for display order.
4. Fill verifiable fields as JSON, e.g.
   - confirmed: `{"status":"verified","value":"$650 / semester","source":"https://…","asOf":"2026-06-22"}`
   - unconfirmed: `{"status":"unverified"}`
   - N/A (pros only): `{"status":"not_applicable"}`
5. Record the pages you consulted in `org_sources` (the audit trail).
6. **Verify**, then flip `listing_status` to `published`. It appears to parents immediately.
   To pull a listing, set it back to `draft` / `in_review` — it disappears just as fast.

### B. data.json + reseed (bulk edits, full reproducibility)

`data.json` is the human-editable source of truth, validated by `schema.json`.

1. Edit `data.json` (add/verify orgs; cite sources; set `listingStatus`).
2. Sync the generated copies and apply locally:
   ```bash
   node scripts/sync-data.mjs      # validates data.json, then regenerates seed.sql AND the dataset embedded in the HTML
   npx supabase db reset
   ```
   The script refuses to write anything if `data.json` fails validation (bad shape, a
   value on an `unverified` fact, out-of-scope metro, duplicate id, …), so a mistake
   can't spread to the generated copies.
3. For the hosted DB, load the regenerated `seed.sql` deliberately (Studio SQL editor or
   `psql`) — and remember it's destructive (it clears listing tables and cascades to `saved`),
   so use this path for initial load / staging, not routine edits on a live DB with accounts.

> Keep `data.json` and the database in sync. Treat `data.json` as canonical for bulk work and
> Studio for one-off tweaks; if they diverge, reconcile before a reseed.
> `node scripts/sync-data.mjs --check` tells you instantly whether the generated file copies
> (seed + the dataset embedded in the HTML) still match `data.json` — it fails if anything drifted.

---

## Publish / unpublish checklist

- [ ] `name`, `type`, `lat`/`lng`, `area`, `website` correct; `metro` = the org's region,
      spelled exactly as in SCHEMA.md → *Regions* (scope: California, 2026-12-15 —
      borderline calls are Milai's). A listing in a region that hasn't launched yet stays
      `in_review`.
- [ ] At least one ensemble.
- [ ] Every `verified` fact has a real, public `source`; everything else is `unverified`.
- [ ] `not_applicable` used only on professional orgs.
- [ ] `reviews` left `null` (no real aggregated source yet — never invent one).
- [ ] `sources[]` lists the pages you checked, with dates.
- [ ] `last_verified` set to today.
- [ ] Flip `listing_status` → `published`.

**Refresh cadence (Milai, 2026-10-10 — replaces the weekly plan of 2026-07-06):
two seasonal sweeps a year, in late February (ahead of spring auditions) and early
June (ahead of summer auditions), run as scheduled tasks in the Claude.ai project.**
Claude researches every orchestra with citations and drafts a review list; Milai
approves; nothing changes without her OK. Reports from the inbox trigger a
re-check of that listing in between.

Between sweeps the site stays honest on its own: audition badges are computed from
`opensOn` / `closesOn` ("dates decide", see SCHEMA.md), so a round closes itself on
its deadline, and past concerts drop off the boards. A re-check that confirms a value
updates its `asOf`; one that can't confirm it flips the fact back to `unverified` —
never leave a stale value looking fresh.

**Filling audition dates during a sweep**
- Only on a `verified` window, restating dates that page states: `closesOn` = the
  application deadline (soft deadline or late registration → the last day a family
  can still get in; no deadline → the last audition day); `opensOn` only when the
  page gives a start date.
- "Each spring", "usually in August", "by appointment" → no dates. The card then
  says "Dates: check their site", which is the honest answer.
- When a round has closed and the next one isn't posted, keep the closed dates —
  "Closed for this round" plus the last window tells families when to look again.

**Getting a sweep onto the live site without touching Saved lists**
1. Update `data.json`, then `node scripts/sync-data.mjs` (validates + regenerates).
2. `node scripts/audition-updates-sql.mjs > audition-updates.sql` — prints in-place
   UPDATEs for every audition and each org's `last_verified` (no truncate).
3. Supabase dashboard → **SQL Editor** → paste → **Run**. The last line returns the
   audition count; it should match the number the file's comment states.
Adding or removing an audition is still a Studio job (path A). Adding a whole new
organization is not — see the next section.

### Growing the map: new listings, a batch at a time (Milai, 2026-12-15)

A weekday scheduled task in the Claude.ai project writes up a small batch of new
organizations from `EXPANSION-QUEUE.md` — same rules as every listing here: official
pages only, every fact verified with source and as-of date or left unverified, pin
checked, `sources[]` filled, `lastVerified` = the day it was checked. Each run adds its
batch to **one open pull request** (branch `listings/next`) and sends Milai a short
summary. How much it does each day follows the level in `RUN-BUDGET.md` (Milai, 2026-12-29:
less when her weekly Claude usage runs low). The pull request description lists every listing in it with its sources and
anything that needs her call. A second Claude checks every batch before the summary goes
out (below).

- **Every draft is written as `in_review`** — invisible to parents wherever it ends
  up. (Cloudflare was found on 2026-12-15 to publish *every* pushed branch, not just
  `main`; until Milai turns that off in Cloudflare → the `tutti` Worker → Settings →
  Build → Branch control, a draft must be safe even on the live site.)
- **Milai approves by replying in the run's chat** — "publish" (or "merge it"), after
  any "drop <name>". Claude then flips that pull request's **Southern California**
  listings to `published`, merges it, and loads them into the live database (below).
- **Listings in a region that hasn't launched** (the rest of California) stay
  `in_review` through that merge: saved, still invisible. A region launches when Milai
  says so (roughly 15+ verified listings): flip its listings to `published`, update the
  region wording parents see (rail subtitle, page description, quick-location chips,
  start view), merge, load with `--sync-status`.

**Never stop to ask for permission (Milai, 2026-12-16)**

Open a web page only when a web search in the same session has just returned its address, and
copy that address exactly. An address taken from a file, guessed or shortened can bring up a
permission card, and the run then waits until Milai answers it. So search for the group first,
even when its address is already in `EXPANSION-QUEUE.md` or `data.json`. If no search returns
the page, use what the search result shows as a lead, leave the fact `unverified`, and say so.

**The second check (Milai, 2026-12-16)**

One Claude writes a batch. A different one checks it before Milai sees it. The checker gets
the facts and what their pages say, never the writer's reasoning, so it can't repeat the
writer's mistake.

1. **Save what each page says.** Whenever the writer opens a page for a listing (every page that
   will be in its `sources`), it asks the page this question, word for word, and saves the answer
   unchanged in a notes file outside the repo:

   > Report everything on this page about: season and dates; concerts (date, time, place,
   > program, price); auditions and applications (who, when, where, deadline, fee); tuition, fees
   > and financial aid; rehearsals (day, time, place); who can join (ages, grades, level, where
   > they live, permissions needed); what kind of group it is, its size and its history. Keep the
   > page's own wording for dates, prices, ages and conditions. Include anything marked to be
   > announced, tentative, cancelled, closed, full or from an older season, and any date that shows
   > how old the page is. Say "not mentioned" for topics the page doesn't cover.

   `notes.json` looks like `{ "https://page": { "opened": "2026-12-17", "says": "…" } }`.
2. **Line them up.** `node scripts/check-claims.mjs --ids <today's ids> --notes notes.json >
   claims.json` puts every fact a parent would see next to what its page says. The facts come
   straight from `data.json`, so none can be left out. It stops if a cited page has no notes, and
   names every page under `sources` that has none: the description, ages and instruments often
   rest on those.
3. **Check.** A fresh Claude follows `CHECKER-BRIEF.md` and gives every fact one answer. It works
   from that one file and never opens the web. `node scripts/check-claims.mjs --answers
   answers.json claims.json` refuses until every fact is answered.
4. **Fix the drafts.** The writer acts on every answer except `matches`, then runs
   `node scripts/sync-data.mjs` again:

   | answer | what the writer does |
   |---|---|
   | `overstated` | Reword it, so the card is no more certain than the page. |
   | `wrong` | Correct it from the page, or make it `unverified`. |
   | `not_found` | Cite the page that does say it, or make it `unverified` (in a description: cut it). |

   When the two disagree, the card gets the more careful wording and Milai gets the question.
5. **Write it down.** One line in the region's ledger (how many facts were checked, what
   changed), one line in the pull request, one line in Milai's summary.

To check a listing that is already live, do the same with its id. Changing a live listing still
needs Milai's OK first.

**Standing calls for new listings (Milai, 2026-12-15 and 2026-12-29)**
- **Mostly college or graduate students → `collegiate`, never `youth`.** "Youth orchestra"
  reads as a children's orchestra. It doesn't matter whether a university runs it, whether
  its name says "young", or whether it also takes some younger players: say in the blurb who
  plays in it and the youngest age it takes. (First case: California Young Artists Symphony.)
- **Rehearsals that move around → pin the place its own page calls the default**, and say in
  the rehearsal line that the place changes. No default on its pages? The usual rule applies:
  its street address, or hold it.
- **A school's own orchestra → list it as the school's orchestra, with no audition information**
  (Milai, 2026-12-29). When a college orchestra takes only its own students (it doesn't audition
  players from outside the school), list it anyway, with its website and the usual information,
  say in the blurb that it's the school's own orchestra and only its students can join, and leave
  out the audition. The other rules still apply: dated proof of this season on its own pages, a pin.
  The same goes when its pages describe only a college class and don't say whether outside
  players can join (Milai approved, 2026-12-29: MiraCosta). (First cases: Claremont Concert
  Orchestra, UC Irvine Symphony Orchestra, MiraCosta College Symphony Orchestra.)

**Loading merged listings into the live database** (never the seed — it wipes Saved lists):
1. `node scripts/new-orgs-sql.mjs > new-orgs.sql` — inserts every listing in `data.json`
   that the database doesn't have yet, with its ensembles, concerts, auditions and
   sources. Existing rows aren't touched; running it twice changes nothing.
   `--sync-status` also copies `listing_status` from `data.json` onto listings already
   in the database (for a region launch, or pulling a listing).
2. Supabase → **SQL Editor** → paste → **Run** (or the next scheduled run does it through
   the Supabase connector). The output lists what was added; the last line shows the
   published and total counts.

---

## Proposed (not built): a thin publish/unpublish admin view

The plan said to **propose before building** an internal admin view. Recommendation: for the
current handful of curated LA orgs, **Studio is enough** — it already gives you a table editor,
JSON fields, and one-click status changes behind your login. Building a custom admin screen now
would be effort spent on a problem Studio solves.

Revisit a small internal admin page when one of these is true: you're routinely toggling many
listings, a non-technical collaborator needs to publish without Studio access, or you add
self-service submissions (the `provenance_type` / `submitted_by` hooks already exist for that).
At that point a minimal authenticated page with a published-listings table and a publish/unpublish
toggle (writing `listing_status` via the service role) would be the right size. Say the word and
it's a focused follow-up.
