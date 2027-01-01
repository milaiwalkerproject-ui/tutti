# Tutti — Verification Ledger (SoCal expansion · batch 2, then the weekday runs)

_Built: 2026-07-06 · reviewed by Milai same day · 25 organizations · Southern California scope (Bakersfield → San Diego, coast → ~Irvine ±50 mi; Inland Empire in, Santa Barbara & Coachella out)._

Every record is `listingStatus: "in_review"` — nothing reaches parents until you flip it to `published`. Every verified value carries a source URL fetched 2026-07-06; every fact we couldn't confirm is `unverified` with no value (renders as "Check their site"). Ratings are `null` everywhere by design.

**Counts:** 18 youth · 6 professional · 1 community. By region: Greater LA 6, Orange County 5, San Diego County 5, Ventura County 2, Kern County 2, Inland Empire 5. Core verifiable fields: 85 verified / 22 unverified / 18 not-applicable. Audition windows: 30 verified / 8 unverified.

---

## Decisions locked 2026-07-06 (Milai)

1. **Laby Harmony Project removed** from this batch (thin activity evidence). Moved to the batch-3 pipeline — reconfirm with the program director before it ever ships.
2. **Temecula Valley Youth Symphony stays as drafted.** Site is just slow to update; the rendered-browser reads stand.
3. **Coordinates: ±3 miles is the accepted tolerance.** All 25 pins are venue-, office-, or campus-based and sit well inside that. Resolved — no per-org coordinate review needed.
4. **Ensemble tier ages and grade→age conversions are accepted as representative ranges**, not quoted facts. No further confirmation needed on age bands.
5. **Pro anchors with empty auditions arrays are accepted as-is** (New West, Bakersfield SO, San Bernardino SO). Union processes gate/filter vacancy info, so absence of postings is normal — we only list what a site actually posts.
6. **Season labels may be approximate.** Orgs label seasons inconsistently; calendar-inferred labels (e.g. Pacific Symphony "2026–27") are fine without exact dates.
7. **Schema change approved:** org-level `metro` enum expanded to the six regions; dataset-level enum adds `"Southern California"`; version `2.1.0`. The live LA `data.json` re-validates unchanged against the new `schema.json`.

**Merging:** this `data.json` contains only the 25 new orgs. Append its `organizations` into the live file, set the merged file's top-level `metro` to `"Southern California"`, bump `version` to `2.1.0`. Ids have no collisions with the published 11.

---

## ⚑ Remaining flags (not covered by the decisions above)

- **San Diego Symphony July concerts** — the homepage lists dates without years (year inferred from the live 2026 page). Re-check July 12/17/31 before publishing, or drop the three performances; everything else on the record is solid.
- **Stale-but-labeled figures** shown as verified because the value says which cycle it belongs to: SBSYO season + tuition (2025–26), SCVYO $420 fee (Symphony Orchestra, Spring 2026), CSUN season (2025–26), RAA's $1,200 RYO tuition (page carries 25–26 PDFs). These will want a refresh when orgs post 2026–27 numbers.
- **MSLM audition FAQ dates are from 2021–22** — window left unverified; their office is the only current source.
- **OCYS's own site (ocyouthsymphony.com) is JS-walled**; the record is built from its parent Philharmonic Society pages (authoritative). Could browser-check like TVYS if you want the org's own site in sources.
- **SBSYO winter-concert price** (`from: 10`) comes from the page's standing "$10 general admission" policy for youth concerts, not a per-event listing.
- **ECYS `financialAid: true`** rests on stated $100–$500/semester stipends (program is tuition-free, so "aid" is arguably moot).
- **No-audition programs got verified windows** with explanatory values (ICYOLA "open enrollment via interest form"; MSLM La Petite "no audition — seating assessments"), matching the SMYO precedent.
- **Classification calls** (flagging, not blocking): ECYS typed `youth` though its Advanced Division runs to age 28; CSUN typed `youth` though university-hosted; San Bernardino Symphony typed `professional` on structure; Claremont SO `community` (Culver City pattern); Riverside Arts Academy listed because it operates the Riverside Youth Orchestra (its mariachi program excluded as non-orchestral); MSLM record scoped to the youth arm only; SCYSO kept in Orange County though one of its three rehearsal sites is Ontario; single mixed-level orgs use ensemble level `Intermediate` as nearest enum. Piano/saxophone admitted by several orgs sit outside the instruments enum — noted in ensemble descs.

---

## Still needs confirmation, per organization

A field listed here renders as **"Check their site"** until you confirm it.

### Greater Los Angeles (6)

- **ICYOLA** (youth) — rehearsal day/time/venue (site says only "weekly"); financial-aid policy; finale ticket price.
- **Claremont Young Musicians Orchestra** (youth) — tuition; financial aid; 2026–27 CYMO/Intermezzo audition dates (site says "posted July 2026" — re-check shortly).
- **Santa Clarita Valley Youth Orchestra** (youth) — financial aid; per-ensemble tuition beyond the verified Symphony Orchestra $420/Spring 2026 fee.
- **CSUN Youth Orchestras** (youth) — rehearsal schedule; commitment; tuition amount (payment portal behind a login); financial aid; 2026–27 audition dates (recurring windows verified in general terms).
- **Claremont Symphony** (community) — membership dues; financial aid; 2026–27 concert dates. Its association also sponsors the separate Claremont Youth Symphony Orchestra — batch-3 candidate; don't merge the two.
- **Musique Sur La Mer Youth Orchestras** (youth) — tuition amount (in a registration PDF); current audition dates.

### Orange County (5)

- **Pacific Symphony** (professional) — commitment terms; ticket prices for the two dated Segerstrom concerts (Aug 15 Symphony in the Cities verified free).
- **Pacific Symphony Youth Ensembles** (youth) — ✅ nothing outstanding among core fields; next spring's audition dates will need a refresh (2026–27 cycle closed May 1).
- **Orange County Youth Symphony & String Ensemble** (youth) — next audition window (2026–27 cycle closed May 13); 2026–27 concert dates ("calendar being finalized").
- **South Coast Youth Symphony Orchestra** (youth) — tuition and financial aid (in a registration packet PDF); opening-concert venue/price.
- **Community Youth Orchestra of SoCal** (youth) — ✅ nothing outstanding among core fields; 2026–27 rehearsal venue itself is "Irvine/Tustin area, TBC" (caveat inside the verified value).

### San Diego County (5)

- **San Diego Symphony** (professional) — July concert prices, and the July dates re-check above.
- **San Diego Youth Symphony & Conservatory** (youth) — ✅ nothing outstanding; registration is open right now (July 6–30). Use keynote-music.org, not the stale sdys.org, for re-checks.
- **San Diego Civic Youth Orchestra** (youth) — financial aid (a $25 audition fee appeared only in a search snippet and was deliberately left out).
- **Mainly Mozart Youth Orchestra** (youth) — beginner-enrollment window (enrollment live, no stated deadline).
- **East County Youth Symphony** (youth) — Nov 18 concert ticket price.

### Ventura County (2)

- **New West Symphony** (professional) — commitment terms; concert prices. (Blurb still truthfully mentions its Laby Harmony education program even though Laby is no longer a separate listing.)
- **Lyceum Oaks Youth Orchestra** (youth) — ✅ core fields all verified; concert ticket prices only. **This is the renamed Conejo Valley Youth Orchestra** (cvyo.org 301-redirects — verified), so CVYO searches should land here.

### Kern County (2)

- **Bakersfield Symphony** (professional) — commitment terms; concert prices.
- **Bakersfield Youth Symphony** (youth) — ✅ nothing outstanding ($275/yr, Sept 12 auditions, CSUB Sundays all verified); dated concerts live in a calendar PDF.

### Inland Empire (5)

- **San Bernardino Symphony Youth Orchestras** (youth) — 2026–27 audition dates and tuition (verified figures labeled 2025–26); winter-concert venue.
- **Riverside Arts Academy / Riverside Youth Orchestra** (youth) — specific audition dates; dollar tuition for the smaller classes; dated performances.
- **Temecula Valley Youth Symphony** (youth) — tuition; financial aid; 2026–27 session dates (kept per decision 2; rehearsal/commitment/season/rolling auditions verified via rendered pages).
- **Redlands Symphony** (professional) — ✅ core fields verified (75th-anniversary 2026–27 season, AFM Local 47, rolling substitute list); concert prices only.
- **San Bernardino Symphony** (professional) — season label; commitment; venues/prices for the Sep 5 and Dec 12 concerts. Kept because it anchors the SBSYO youth listing.

---

## Excluded — do not ship (with evidence)

- **Laby Harmony Project of New West Symphony** — removed from batch 2 by Milai (2026-07-06): activity evidence too thin (newest dated program evidence spring 2025; no public application page). In the batch-3 pipeline; confirm directly with New West before listing.
- **NYO New Youth Orchestra (San Diego/Sorrento Valley)** — site frozen in 2014 ("Spring Concerts 2014"); a same-address Yelp listing is marked closed.
- **Redlands Youth Symphony (U of Redlands CSMA)** — official page still says "RYS resumes September 2024!"; no 2025–26 or 2026–27 evidence. Email csma@redlands.edu before any future listing. (Reference if it revives: ages 11–18, Wed 6:30–8:30 PM, $110/semester.) **Update 2026-12-17: it's running again this season. Drafted in that day's run (below).**
- **Ojai Youth Symphony** — no official site found; no activity evidence since 2024.
- **Youth Philharmonic Orchestra (San Diego)** — active nonprofit, but operates as City Heights Music School (classes/camps/mariachi), not a placement youth orchestra.
- **Valley Youth Orchestra** (Delta, **Colorado**) and **San Juan Symphony Youth Orchestras** (Durango, CO) — out of region; they surface in LA/OC searches.
- **Santa Barbara / Coachella / high desert** — out of scope per Milai's call; nothing drafted.

---

## Batch-3 pipeline (found in July; worked down by the weekday runs)

*Since 2026-12-15 the live list is `EXPANSION-QUEUE.md`; what each run wrote up is logged at the end of this file.*

Youth: **Laby Harmony Project** (Ventura — needs direct activity confirmation), **Claremont Youth Symphony Orchestra** (claremontyouthsymphony.org — 44th season), **California Young Artists Symphony** (cyasymphony.org — LOYO's tuition-free pre-professional sister; straddles Ventura/LA — strong candidate), **Symphonie Jeunesse** (Redlands — 17th season per Nov 2025 news, no site found), **Orange County Symphony Youth Wind Symphony** (Anaheim), **Four Seasons Youth Orchestra** (Mission Viejo — unvetted), **California Philharmonic Youth Orchestra** (location unconfirmed), **The Opus Project** (Chula Vista — SDYS's free after-school sibling), **Fortissimo Orchestra Program** (San Marcos — school-program shape).

Community/pro/collegiate: Beach Cities Symphony (Torrance), Thousand Oaks Philharmonic, Channel Islands Chamber Orchestra, La Jolla Symphony & Chorus, Poway Symphony, Palomar Symphony (collegiate), Ventura College Symphony (collegiate), CSUSB Symphony (collegiate), Riverside Philharmonic (third IE anchor — active, no next-season listings yet), Redlands Community Orchestra, MSLM Chamber Orchestra (pro arm).

---

## Global notes

- `reviews: null` for all 25 by design; no stars render.
- All records `provenanceType: "curated"`, `lastVerified: 2026-07-06`.
- The approximation policies above (pins, age bands, season labels) don't loosen the honesty contract where it counts: **prices, tuition, and audition dates are still exact-or-unverified, never approximated.**
- Audition statuses are date-relative to 2026-07-06 and will drift — several windows close in late July (SDYS July 30, MMYO July 31, SD Civic July 18), so publishing the approved youth records this month preserves the most value.
- Research method: 5 parallel researchers; official-site fetches only for verified facts (search snippets never accepted); every org passed an activity check except TVYS (accepted, decision 2) — and Laby, which was removed.

---

## Weekday runs (from 2026-12-15)

Same rules as above. One entry per run, newest last. Every draft is `in_review` until Milai replies "publish".

### 2026-12-15 — 4 drafted, 0 skipped · all 4 published the same day (Milai: "publish")

**California Young Artists Symphony** (`cyas`), **Claremont Youth Symphony Orchestra** (`claremont-yso`), **Beach Cities Symphony** (`beach-cities`), **La Jolla Symphony & Chorus** (`ljsc`). All four show a current season on their own pages. `lastVerified` and every `asOf`: 2026-12-15.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `cyas` | UCLA campus, Westwood: where it rehearses "by default" (their Apply page) | Wikipedia's coordinates for UCLA |
| `claremont-yso` | 951 W. Foothill Blvd, Claremont (Claremont Community School of Music, where all four groups rehearse) | Placed by street number between Indian Hill Blvd and Mountain Ave. No address lookup was reachable from this run; expect it to be within about a quarter mile. Worth a look on the map. |
| `beach-cities` | Redondo Union High School, Redondo Beach (rehearsals and concerts) | Wikipedia's coordinates for the school |
| `ljsc` | Mandeville Auditorium / 9500 Gilman Drive, UC San Diego | The directions link on ljsc.org |

**Judgment calls (Milai can flip any of these)**

1. **CYAS pin: UCLA for now, Greater Los Angeles — settled by Milai, 2026-12-15.** The rehearsal place moves around; UCLA is what their page calls the default, and the card says the place depends on the concert venue. (Its mailing address is a suite number in Newbury Park, Ventura County.)
2. **CYAS type: collegiate, not youth.** Milai, 2026-12-15: it isn't a youth orchestra. Its players are college and graduate students, and "youth orchestra" reads as a children's orchestra. She left the exact label open; collegiate is the closest of the four types (Claude's pick, hers to flip). Pre-college players can still audition from 13, so the card says both. It is Tutti's first collegiate listing, so the Collegiate filter button and legend color (the existing slate) went in with it.
3. **CYAS ages show as 13–99.** Their page gives a minimum (13 at the start of the season) and no maximum, so none was made up.
4. **CYAS tuition row shows the stipends** ($100 / $350–$550 per cycle) as printed on the Apply page. No page says "tuition-free", so the listing doesn't either.
5. **CYSO ages.** The site states a range only for the top group (sixth grade through college → 11–22). PSE's 8–14 is "Grades 3–8" from the music school's 2023–24 catalog, the newest official page that gives one. Da Capo and Enharmonic Strings go by experience, not age, so they carry the whole program's range (8–22) and say so.
6. **Community orchestras at 18–99.** Neither Beach Cities nor La Jolla states an age. 18–99 follows the Claremont Symphony listing; both cards say the site gives no minimum.
7. **Beach Cities rehearsal time** is from a page still headed "Season 76 | November 2025 – May 2026". Shown with that label, like the other stale-but-labeled figures.

**Where an org's own pages disagree**

- CYSO, Enharmonic Strings: the rehearsal schedule ends it at 7:15 PM; the handbook, FAQ and group page say 7:30. The listing says "from 6:30 PM".
- CYSO, instruments needed for rolling auditions: the list changed during the fall (percussion dropped off; double bass no longer for CYSO). The listing shows only instruments on both versions and points to the page.
- CYAS, first fall rehearsal: October 17 on one page, October 24 on another. Not used.
- La Jolla, "Beyond the Veil" (March 13–14): the season page also lists Anna Clyne's *Masquerade*; the concert page doesn't. The listing names the two works on both.
- Beach Cities spells its February title "A Beethoven Spectular"; the listing uses "Spectacular".

**Still needs confirmation** (shows as "Check their site")

- **California Young Artists Symphony** — financial aid; the exact January 2027 date auditions open.
- **Claremont Youth Symphony Orchestra** — concert ticket prices (January 23, June 5).
- **Beach Cities Symphony** — dues; commitment; financial aid. Its full 77th-season schedule is a picture this run couldn't read, so only February 7 is listed.
- **La Jolla Symphony & Chorus** — rehearsal night and place (the members' page is behind a password); dues; financial aid; audition dates; ticket prices.

### 2026-12-16 — 5 drafted, 1 on hold · all 5 published the same day (Milai: "after that you may publish")

**Palomar Symphony Orchestra** (`palomar-so`), **CSUSB Symphony Orchestra** (`csusb-so`), **Thousand Oaks Philharmonic** (`tophil`), **Poway Symphony Orchestra** (`poway-so`), and **Channel Islands Chamber Orchestra** (`ci-chamber`), added the same afternoon once Milai settled its pin. All five show a 2026–27 season on their own pages. `lastVerified` and every `asOf`: 2026-12-16.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `palomar-so` | Howard Brubeck Theatre, 1140 W. Mission Road, San Marcos (Palomar College) | The map link on the college's own April 10 concert page |
| `csusb-so` | The Cal State San Bernardino campus, 5500 University Parkway | Mapcarta (an open-data map site). It marks the campus, not the Performing Arts Center itself; expect it to be within about half a mile. |
| `tophil` | Scherr Forum Theatre, 2100 E. Thousand Oaks Blvd., the concert hall address on its Contact page | Wikipedia's coordinates for the Thousand Oaks Civic Arts Plaza |
| `poway-so` | Tierra Bonita Elementary School, 14678 Tierra Bonita Road, Poway, the rehearsal place on its musicians' page | Mapcarta, which puts the school 650 feet north of Twin Peaks Middle School |
| `ci-chamber` | Ventura First United Methodist Church, 1338 East Santa Clara Street, Ventura, where most of its concerts are | churcheslist.com's coordinates for that address. The street address itself is on the orchestra's own January 2019 concert page. |

**Judgment calls (Milai can flip any of these)**

1. **Thousand Oaks Philharmonic is typed professional.** The queue had guessed community. Its own site calls it a professional orchestra whose players are union musicians (AFM Local 47).
2. **Thousand Oaks Philharmonic's pin is its concert hall.** It has no office and doesn't say where it rehearses. Its Contact page gives the hall's street address.
3. **Thousand Oaks Philharmonic's tuition row shows what families pay.** Professional orchestras normally hide that row, and the compare table then says "No tuition (professional)". Here young soloists pay $110 or $55 to enter and $900 if chosen, so the card says so. Financial aid stays "Check their site" for the same reason.
4. **Its competition is listed as a second tier, ages 5–18,** so the orchestra shows up when a parent filters by a child's age. The page says elementary, middle or high school students who are 18 or younger in the calendar year of the audition; 5 is kindergarten age.
5. **No children's names.** Its concert pages name the young soloists; the listing doesn't. Same for Channel Islands.
6. **Palomar is typed collegiate** because everyone in it registers through the college. Its page is open to "community members, professional musicians, and college students", so community would also be fair.
7. **CSUSB starts at 14,** the usual age for ninth grade, the youngest grade its page names. It has no upper limit (14–99).
8. **CSUSB's tuition row covers high school juniors and seniors only** ($10.50 a term, High School University Program). No page says what community players pay. Open University is $340 per undergraduate unit, but that page gives no year and nothing says how many units the orchestra counts for, so it isn't on the card.
9. **Palomar and Poway at 18–99.** Neither gives a minimum age; both cards say so.
10. **Levels.** Palomar and CSUSB are Advanced (both by audition). Poway is Intermediate, the nearest fit for "medium to advanced".
11. **Channel Islands' pin: Ventura First United Methodist Church for now — settled by Milai, 2026-12-16 ("until future notice").** Its pages give only a PO box and no rehearsal place. Three of the four concerts it listed this fall are at the church.
12. **Channel Islands is typed professional.** An older page on its site says it "features professional musicians who live and perform in Ventura County".
13. **Channel Islands' soloist tier shows ages 5–21.** The page sets only an upper limit (21, or 25 for singers). 5 is the same floor used for Thousand Oaks Philharmonic, and the card says no minimum age is given.
14. **Channel Islands' instruments: strings, winds and harp only,** because those are the ones its pages name. Its programs call for brass and percussion too, but no page says so.

**Where pages are old or disagree**

- **CSUSB's orchestra page** could only be read as a copy saved October 7 in the morning. It was read live the same afternoon, with the same rehearsal times, room and audition rule. A copy from fall 2025 gave a different room (127, Performing Arts Building), so check the room again in the February sweep.
- **Palomar's orchestra page** still says its "2014-2015 season will begin in mid August". It gives Tuesdays 7:00–9:50 PM in room D6. That is too old to vouch for, so rehearsals say "Check their site" and link there.
- **Poway's musicians' page** has no date, and the menu on the site doesn't link to it. It gives Mondays 7:15–9:15 PM at Tierra Bonita Elementary School, plus Friday-night and Saturday-morning rehearsals before concerts. Rehearsals say "Check their site" and link there; the pin still uses the school.
- **Thousand Oaks Philharmonic** still has an old program page with 2020–21 prices. Not used.
- **Channel Islands' audition page** says both "Application Open Now" and "Application for 26-27 Season Now Closed". Its own deadline was May 1, 2026, so the card says closed.
- **Channel Islands' scholarships** ($1,000 each) close December 18, 2026. The card mentions the fund but not the date or amount.
- **High School University Program, spring 2027:** applications close January 31, 2027. That date is not on the CSUSB card, because the orchestra holds auditions in the first week of the semester, which may come sooner.

**Still needs confirmation** (shows as "Check their site")

- **Palomar Symphony Orchestra** — rehearsal time; audition dates; ticket prices; financial aid.
- **CSUSB Symphony Orchestra** — ticket prices; Young Artist Competition dates; financial aid. No spring 2027 concert dates were posted yet, so none are listed.
- **Thousand Oaks Philharmonic** — ticket prices; rehearsals; the next competition date (the site says "to be announced"); any help with the $900 fee.
- **Poway Symphony Orchestra** — rehearsal time; registration fee; when you can join; ticket prices; financial aid.
- **Channel Islands Chamber Orchestra** — rehearsals; commitment; the exact spring 2027 application dates; whether it has brass and percussion sections.

**Found by the second check's trial, 2026-12-16 (live listings, so nothing changes without Milai's OK)**

The trial compared 43 facts on four of these listings with 11 saved pages (8 facts had no saved page and weren't checked). Two lines need a change:

- **Thousand Oaks Philharmonic, audition dates.** The card says "Held each fall at Cal State Northridge". The same page says the next one (for 2027–28) has no date, place or deadline yet. Suggested: "Usually held each fall at Cal State Northridge. The date, place and deadline for 2027–28 aren't announced yet."
- **CSUSB, who can audition.** The card says strings, winds, brass, percussion and harp. The orchestra's page lists string, woodwind, brass, percussion and keyboard, and doesn't mention harp (a harp does appear in a spring 2024 concert program). Suggested for the audition line: "Strings, winds, brass, percussion, keyboard".

**Checked, not written up**

- **Riverside Philharmonic** — hold. The newest event on its homepage is May 7, 2026, and nothing is posted for 2026–27. Re-check in the February sweep.

**New lead:** Crescendo Youth Orchestra (plays in Palomar's April 10, 2027 concert). Added to the queue, ahead of the remaining community and college rows.

### 2026-12-17 — 4 drafted, 2 on hold, 1 dropped · all 4 published the same day (Milai: "publish")

**Prelude Strings** (`prelude-strings`), **Redlands Youth Symphony** (`redlands-ys`), **Ventura College Symphony Orchestra** (`ventura-college-so`) and **Redlands Community Orchestra** (`redlands-co`). All four show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-17.

**The second check.** A separate Claude compared 57 facts with 24 saved pages: 54 matched, 3 were overstated, and all 3 were changed. Ventura College's card then got the college's spring dates, so its 15 facts were checked again: 1 more was overstated and changed.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `redlands-ys` | Audition badge | "Closed for this round", from the last audition day (August 25, 2026) | "Dates: check their site". The August dates still show. |
| `ventura-college-so` | Season | "2026–27 school year" | "Spring 2027 college semester starts January 11", from the college calendar |
| `ventura-college-so` | Audition note | gave the college's late-registration dates | says to check whether the class runs in spring |
| `redlands-co` | Commitment | weekly rehearsals and three concerts a year, from its May 2024 program | "Check their site" |

**Question for Milai: the Redlands Youth Symphony badge.** Our own rule (CURATION.md → *Filling audition dates*) says that without a deadline, the round closes on the last audition day. The checker disagreed here: the page doesn't say new players can't join later, and spring semester starts January 12, 2027. So the card takes the more careful wording until she decides.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `prelude-strings` | Calvary Church of Santa Ana, 1010 N. Tustin Ave. (rehearsals, auditions and concerts) | Wikipedia's coordinates for the church |
| `redlands-ys` | University of Redlands, 1200 E. Colton Ave. (it rehearses in University Hall or Memorial Chapel) | Mapcarta. It marks the campus, not the building; expect it to be within about a quarter mile. |
| `ventura-college-so` | Ventura College, 4667 Telegraph Road | Mapcarta. It marks the campus, not the Performing Arts Center (4700 Loma Vista Road); expect it to be within about half a mile. |
| `redlands-co` | Redlands High School, 840 E. Citrus Ave., the concert hall address on its home page | Mapcarta's coordinates for the school |

**Judgment calls (Milai can flip any of these)**

1. **Redlands Community Orchestra's pin is its concert hall.** Its only mailing address is a PO box, and no page says where it rehearses. Thousand Oaks Philharmonic was done the same way.
2. **Redlands Community Orchestra shows ages 5–99.** Its May 2024 program says "amateur musicians of all ages", so the usual 18–99 would contradict it. 5 is the floor used for Thousand Oaks Philharmonic and Channel Islands. The card says there's no minimum age and to ask before bringing a younger child.
3. **Ventura College is typed collegiate,** like Palomar, because everyone in it enrolls through the college. Its page is open to "VC students, pre-college students, and community members".
4. **Ventura College starts at 14,** the usual age for ninth grade, with no upper limit. Younger students can take college classes too, but 8th graders and below first meet with a college vice president. The card says both.
5. **Ventura College is Advanced.** The college catalog says the Symphony Orchestra is "for experienced orchestral musicians". The music department's page says "students of all levels", which covers all its classes.
6. **Ventura College's tuition row covers school students only.** Two college pages say "approximately $75 per class", but their sign-up steps are for fall 2025, so the amount isn't on the card.
7. **Redlands Youth Symphony's instruments: strings and percussion only,** because its page names no others. The card says to ask about winds and brass.
8. **Prelude Strings' levels.** Beginner for the first group, Intermediate for the other two, going by the Suzuki books each one asks for (Book 1, 3 and 4). Ages 8–13 are its handbook's own words.

**Where pages are old or disagree**

- **Prelude Strings' audition page** shows the August 2026 audition dates next to the grades for 2027–28. The August 2027 dates aren't posted. The $40 audition fee comes from its payments page, which has no date.
- **Redlands Youth Symphony's registration form** was opened at `prod.www.redlands.edu`, the address the search gave. The orchestra's own page links the same file at `www.redlands.edu`. If the card's link ever breaks, use that one.
- **Ventura College's orchestra page** has no date. It gives Fridays 3:30–6:20 PM (Symphony) and Thursdays 7:00–9:00 PM (Chamber), and the card says the page names no semester.
- **Redlands Community Orchestra's home page** still has sample text in its footer, with an address in Kansas. Its older site (redlandscommunityorchestra.org) couldn't be opened, and no search returned the November 2026 program itself.
- **Local news says Redlands Community Orchestra's concerts are free.** Its own pages don't, so the card doesn't either.

**Still needs confirmation** (shows as "Check their site")

- **Prelude Strings** — financial aid. (2027–28 tuition isn't posted; the card labels $960 as 2026–27.)
- **Redlands Youth Symphony** — audition dates for the next round, and whether new players can join for spring; the place and ticket price of the March 21 concert; financial aid.
- **Ventura College Symphony Orchestra** — whether the class runs in spring 2027, and in which room; audition dates; spring concerts and ticket prices; financial aid.
- **Redlands Community Orchestra** — rehearsals; commitment; dues; how to join; spring 2027 concerts and ticket prices; financial aid.

**Checked, not written up**

- **Crescendo Youth Orchestra** — hold. It is the new name of Fortissimo, a strings program in San Marcos schools ([Palomar College program, April 4, 2026](https://www.palomar.edu/palomarperforms/wp-content/uploads/sites/119/2026/04/SP26-Joyful-Discoveries-Program.pdf)), and it plays at Palomar again on April 10, 2027. Four searches found no page of its own, and nothing says who can join.
- **MSLM Chamber Orchestra** — hold. MSLM's [events page](https://www.mslmorchestra.com/events/) shows nothing after June 2026. MSLM's youth orchestras are live on Tutti and the page shows nothing new for them either, so check them first in the February sweep.
- **San Diego Young Artists Symphony** — dropped. Two searches found no site and nothing dated.

### 2026-12-18 — 3 drafted, 2 on hold · published 2026-12-29 (Milai: "Ok and publish")

**Orchestra Santa Monica** (`orchestra-santa-monica`), **Santa Monica Symphony** (`sm-symphony`) and **Southern California Philharmonic** (`socal-phil`). All three show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-18, except Santa Monica Symphony's audition window (2026-12-09, the date of the copy it was read from).

**The second check.** A separate Claude compared 45 facts with 18 saved pages: 43 matched, 2 were overstated, and both were changed. Four of its side notes led to more careful wording too.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `socal-phil` | Who can audition | "Ages 13–99", without saying 13 isn't a posted minimum | No minimum age is posted; members include students as young as 13. Same in the group line, and "(13 or older)" is gone from "Good fit if" |
| `socal-phil` | Instruments | "Strings · Percussion" | Row left empty: it calls itself a full orchestra, and its pages name only the current openings. The audition line says "Openings posted for strings and percussion; ask about other instruments" |
| `socal-phil` | Spring concerts (side note) | "Free; a $20 donation is suggested" | Adds that you need a free ticket (paper tickets at the door) and that its concerts page says more details are coming soon |
| `sm-symphony` | Audition window date (side note) | as of 2026-12-18 | as of 2026-12-09: the page could only be read as a copy saved that day |
| `sm-symphony` | Description (side note) | "five a year", with three concerts listed | Says the three still to come this season, in 2027, are at Barnum Hall and the JAMS Performing Arts Center |
| `orchestra-santa-monica` | Audition note (side note) | — | Adds that its Openings page was last updated in July 2025 |

**Question for Milai: the Southern California Philharmonic's Instruments row.** Empty, a parent who filters by instrument won't find it. "Strings · Percussion" would help string families find it, but reads as if it had no winds or brass. The card has the more careful version until she says.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `orchestra-santa-monica` | Eli and Edythe Broad Stage, 1310 11th St, Santa Monica, where all its recent concerts are | Mapcarta's page for the Broad Stage |
| `sm-symphony` | Barnum Hall, 600 Olympic Blvd, Santa Monica, where two of its three 2027 concerts are | Mapcarta's page for Santa Monica High School, whose campus Barnum Hall is on. It marks the school, not the hall; expect it to be within about a quarter mile. |
| `socal-phil` | St. Paul's Episcopal Church, 1221 Wass Street, Tustin, where its concerts are | churcheslist.com's coordinates for that address |

**Judgment calls (Milai can flip any of these)**

1. **All three pins are concert halls,** as for Thousand Oaks Philharmonic and Redlands Community Orchestra. Orchestra Santa Monica and Santa Monica Symphony give only a P.O. Box, and no page of theirs says where they rehearse. The Southern California Philharmonic rehearses on Monday evenings "in Costa Mesa" without naming the place; its office address (13217 Jamboree Rd #231, Tustin) has a unit number, and no search returned a map page for it. Its dress rehearsals and concerts are in Tustin.
2. **Orchestra Santa Monica is typed community,** the queue's guess. Its Openings page invites "advanced non-professional (non-union) players" to audition for volunteer seats, which suggests its other players are union professionals, and its grants include the Musicians Performance Trust Fund and the Performing Arts Equitable Payroll Fund. Professional would also be fair.
3. **Orchestra Santa Monica shows no instruments.** Its pages don't name any (it is a symphony orchestra of 50 to 70+ players). Same rule as Channel Islands: only what its pages name.
4. **Orchestra Santa Monica at 18–99, Advanced.** No minimum age is given; its seats are for "advanced" non-professional players. The card says to ask about a teen.
5. **Santa Monica Symphony at 5–99.** Its audition page welcomes volunteer musicians "of all ages and backgrounds". 5 is the floor used for Redlands Community Orchestra; the card says there's no minimum age and to ask before a younger child applies.
6. **Santa Monica Symphony's "Year-round" badge** rests on its audition page's "open throughout the year".
7. **The Southern California Philharmonic at 13–99 for the orchestra** ("students as young as 13 performing alongside lifelong musicians in their 90s") **and 5–29 for its Young Artists Solo Competition,** listed as a second group, like Thousand Oaks Philharmonic's: the divisions run from 13 and under to 19–29, and its home page says competitors have been as young as 5.
8. **The Southern California Philharmonic's spring concerts** take their year from its Young Artists page (February 26–27, April 9–10, June 4–5, 2027). Its home and Tickets pages list the same dates and longer titles without a year, so the cards use plain titles ("Young Artists concert: instrumental winners").

**Where pages are old or disagree**

- **Santa Monica Symphony's audition page** could only be read as a copy saved December 9, 2026. Its footers say "© 2025", though its pages were edited in 2026.
- **Orchestra Santa Monica's Openings page** was last updated July 31, 2025.
- **The Southern California Philharmonic's home page** still describes the 2025 competition (applications August 15 – September 30, 2025; winners in spring 2026). Its Young Artists page is newer: the 2026–27 competition is closed, and 2027–28 applications open in September 2027. The card follows the newer page. Its Tickets page's description still says "2025-26 season".
- **The Southern California Philharmonic's audition page** names openings for strings and percussion in its text; its page description also mentions harp and piano. The card uses the text.

**Still needs confirmation** (shows as "Check their site")

- **Orchestra Santa Monica** — rehearsals; commitment; dues; audition dates; financial aid; which instruments it needs.
- **Santa Monica Symphony** — rehearsals; commitment; dues; financial aid.
- **Southern California Philharmonic** — commitment; dues; audition dates; the competition's entry fee; financial aid.

**Checked, not written up**

- **Peninsula Symphony** — hold, for the pin (the queue has the details). Everything else is ready, from its own pages: a community orchestra founded in March 1967 by Joseph Valenti and twelve musicians, grown to 60–80 players, led by David Cubek since 2022. Free concerts (admission and parking) at Redondo Union High School Auditorium, 222 N Pacific Coast Highway, Redondo Beach, on Sundays from 5 to 7 PM: February 28 (Sibelius, with Kristie Su), April 25 (Shostakovich 5) and June 27, 2027 (Elgar, with the Knox winner). The 2027 Edith Knox Performance Competition, for instrumentalists under 25 on June 1 of the competition year, takes applications November 1 – December 31, 2026 ($50, non-refundable); preliminaries January 16 and finals February 27, 2027 (free to attend, 1:30–5 PM); prizes $2,000, $1,000, $750 and two $500 honorable mentions. It also co-sponsors a youth orchestra for players through age 18, run as a Los Angeles Harbor College Extended Education course; that page gives no dates, so it would go in the description with "ask whether it is running this year". Pages saved: its 2026–27 season, About, About the Orchestra, Youth Orchestra, Edith Knox Competition and Venue pages.
- **Claremont Concert Orchestra** — hold. Playing (concerts March 6–7 and May 1–2, 2027, at Garrison Theater), but its audition page is for students of the four colleges.
- **The Chapman Orchestra** — still next. Its 2026–27 auditions were open to high school students, community members and alumni (videos due September 3); concert dates and a map page for the Musco Center are still to find.

**How the run went.** 75 web look-ups of the 85 allowed. One page open brought up a permission card: a Wikipedia link a search gave as wikipedia.com redirected to wikipedia.org. It timed out after about five minutes and was withdrawn; nothing else waited on it, and Mapcarta gave the coordinates instead. Next runs: don't open wikipedia.com links; search Mapcarta instead. The queue had the wrong site for the Southern California Philharmonic (it is socalphil.org).

### 2026-12-21 — 4 drafted, 0 on hold · published 2026-12-29 (Milai: "Ok and publish")

**The Chapman Orchestra** (`chapman-orchestra`), **California Chamber Orchestra** (`cal-chamber`), **Bach Collegium San Diego** (`bach-collegium-sd`) and **Burbank Philharmonic Orchestra** (`burbank-phil`). All four show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-21.

**The second check.** A separate Claude compared 50 facts with 27 saved pages: 40 matched, 10 were overstated, and all 10 were changed. The two cards that changed most (Chapman and Bach Collegium) were checked again in their final wording: 23 facts, all matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `chapman-orchestra` | Who can audition | "Strings, winds, brass, percussion" | "Orchestra instruments; the page doesn't say which" |
| `chapman-orchestra` | Instruments | the same four families | adds harp. The only page found that names instruments is its March 2024 program, and the group line now says so |
| `cal-chamber`, `bach-collegium-sd`, `burbank-phil` | Ages of the players (5 facts) | "18–99", with no comment | each group line says that its pages give no minimum age |
| `bach-collegium-sd` | March 5 and April 9 concerts (2 facts) | the noon concert only | also the second performance on its GivingBACH page (March 5 at 5:00 PM at The Vi at La Jolla; April 10 at 7:00 PM in Tijuana), and "check their site before you go" |
| `burbank-phil` | Competition dates | every round "in Burbank" | only the finals have a place: the Salit Conservatory of Music |

- The checker first read Bach Collegium's two pages as disagreeing about March 5 and April 9–10. They list the same program in two series, as they do in November and February. With both on the card, it agreed.
- Side notes, also acted on: the Chapman card says no later audition round is posted yet; the Bach Collegium card says its site *lists* Bach at Noon and GivingBACH under "Free Concerts", because only its menu says so and no concert page gives a price.

**Question for Milai: the "Concert tickets" line on a card.** When a group has free concerts and also concerts whose price we don't know, that line says just "Free". On Bach Collegium's card it would have covered its ticketed concerts in March and May too, so for now all six of its concerts say "Check their site", and the free ones say in words that its site lists them as free. A small change to the page could make the line say "Some free; check their site". No live card shows the problem today.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `chapman-orchestra` | Musco Center for the Arts, 415 North Glassell, Orange, its concert hall on campus | Waymarking's page for the hall (N 33° 47.653, W 117° 51.157) |
| `cal-chamber` | The Merc at the Old Town Temecula Community Theater, 42051 Main Street, Temecula, one of the two halls on its Venues page | Mapcarta's page for Old Town Temecula. It marks the neighborhood, not the theater; expect it to be within about half a mile. |
| `bach-collegium-sd` | All Souls' Episcopal Church, 1475 Catalina Blvd., San Diego (Point Loma), where it is ensemble-in-residence | churcheslist.com's coordinates for that address |
| `burbank-phil` | Burbank High School, 902 N. 3rd St., whose Wolfson Auditorium had its March 2026 concert | Mapcarta's page for the school |

**Judgment calls (Milai can flip any of these)**

1. **Chapman is typed collegiate, ages 14–99.** Chapman students play in it, and high school students, community members and alumni can audition. The page gives no minimum age or grade; 14 is the usual age for ninth grade.
2. **Chapman's audition round shows as closed.** "By September 3" stands under the heading "2026-2027 AUDITIONS", so it means September 3, 2026.
3. **Burbank Philharmonic is typed professional.** The queue had guessed community. Its About page says "the only professional orchestra in the San Fernando Valley".
4. **Burbank's two programs for young people are listed as groups,** like Thousand Oaks Philharmonic's. The competition shows ages 5–30 (the page sets only the upper limit; 5 is the floor used before). The Discovery Conductor Project shows 14–18 (high school students, 18 or younger).
5. **Burbank's pin is a concert hall** and so is California Chamber Orchestra's. Burbank has only a P.O. Box. California Chamber Orchestra's only street address is a mailing address with a suite number (43460 Ridge Park Drive, Ste 220, Temecula), and its concerts move between Temecula and Murrieta.
6. **California Chamber Orchestra and Bach Collegium show no instruments.** Their pages name single players, not sections. Same rule as Orchestra Santa Monica.
7. **Bach Collegium counts as an orchestra.** It calls itself an early music ensemble, with professional singers and a period-instrument chamber orchestra.
8. **Chapman's instruments come from its March 2024 program,** the only page found that names them. The card says so.
9. **No children's or students' names.** Burbank's pages name its young winners; the listing doesn't.

**Where pages are old or disagree**

- **Burbank's Discovery Conductor Project:** its home page and the project's page both say applications are open, but the project's page gives the deadline as November 16, 2026. The card says closed, and to ask.
- **Burbank's concerts:** no search returned its Concerts page, and its home page names no coming concert, so the card lists only the competition finals.
- **California Chamber Orchestra, January 9:** the concert's own page couldn't be opened (its site refused each time), so the start time, program and tickets say to check their site. A search result from another calendar (cmsocal.org) puts this concert at the Golden Bears Theater in Temecula; the orchestra's home page and a second page of its own both say Murrieta United Methodist Church. The card follows the orchestra.
- **California Chamber Orchestra's About page** has no date. It says four concerts a season, mainly at the Old Town Temecula Community Theater. This season's are elsewhere, so the card doesn't repeat that.
- **Bach Collegium's What We Do page** is from about 2025. Only its founding year and its two residencies are used. Its Bach at Noon and Bachfest pages could only be read as saved copies with no date, but every concert on them is dated 2027 (or fall 2026).
- **Chapman's list of ensembles** says they are open to "any Chapman student"; the orchestra's own, newer page adds high school students and community members. The card follows the orchestra's page.

**Still needs confirmation** (shows as "Check their site")

- **The Chapman Orchestra** — rehearsals; tuition, and whether you have to enroll; financial aid; concert dates (none found in five searches); next year's audition dates.
- **California Chamber Orchestra** — start time, program and ticket price on January 9; rehearsals; commitment.
- **Bach Collegium San Diego** — ticket prices for its March and May concerts; whether its free concerts need a reservation; rehearsals; commitment.
- **Burbank Philharmonic Orchestra** — the competition's entry fee, or whether there is one; start time and ticket price of the finals; its next concerts; rehearsals; commitment.

**Checked, not written up** (four is the day's limit; all are `next` in the queue)

- **Downey Symphony Orchestra** — playing. [Its concerts page](https://www.downeysymphony.org/concerts.html) has a free concert on April 10, 2027 at the Downey Theatre.
- **Whittier Regional Symphony** — its [57th Young Adult Artists' Competition](https://whittierregionalsymphony.org/young-artist-competition/) is March 6, 2027 (strings and voice; applications due February 17; $75 fee). Its concerts page still shows January 2025.
- **Corona Symphony Orchestra** — ["Save the date"](https://coronasymphonyorchestra.org/concerts/) for March 20, 2027. It has a Youth Conservatory page to look at.
- **Temecula Valley Symphony** — [31st season](https://temeculavalleysymphony.org/), concerts February 5, March 14 and May 16, 2027.
- **La Mirada Symphony** — a new name, found by chance: [free concerts](https://www.lamiradasymphony.com/la-mirada-symphony-2026-2027-season-2/) January 24, March 14 and May 16, 2027. Added as row 43.

**Peninsula Symphony's pin: settled, off hold.** It has a street address after all: its office, 916 Silver Spur Road #303, Rolling Hills Estates. No map page covers that building, but [Mapcarta's page for the Regal Promenade movie theater](https://mapcarta.com/N1839100824), close by, gives 33.77194, -118.37249. That is well inside the ±3 miles accepted on 2026-07-06, and it isn't on top of Beach Cities Symphony's pin. It is now first in line, so it can be written up on the next run, before its competition closes on December 31.

**How the run went.** 83 web look-ups of the 85 allowed. No permission card came up. A few searches limited to one site failed with an error and worked on a second try. For next runs: no search returned Burbank's Concerts page or any Chapman orchestra dates, so leave those two for the February sweep.

### 2026-12-22 — 4 drafted, 0 on hold · published 2026-12-29 (Milai: "Ok and publish")

**Peninsula Symphony** (`pensym`), **Downey Symphony Orchestra** (`downey-so`), **Whittier Regional Symphony** (`whittier-rs`) and **Corona Symphony Orchestra** (`corona-so`). All four show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-22, except two facts read from copies saved on 2026-12-21 (Downey's April 10 ticket price and Whittier's competition dates), which carry that date.

**The second check.** A separate Claude compared 50 facts with 17 saved pages: 42 matched, 8 were overstated, and all 8 were changed. Whittier's card, which changed most, was checked again in its final wording: 15 facts, 12 matched. The other 3 are its 5–99 ages (the question below).

| Listing | Fact | Before | Now |
|---|---|---|---|
| `pensym`, `whittier-rs` | Ages of the whole listing (2 facts) | "5–99", with no comment | each description says that no page gives a youngest age |
| `whittier-rs` | Young Adult Artists' Competition, as a group and as an audition (2 facts) | "Ages 5–99", and "the page gives no age limits" at the end | starts with the ages: none on the page; it is called a Young Adult competition, so ask whether your child's age fits |
| `whittier-rs` | January 17 concert, place | "12417 E. Philadelphia St." | the auditorium is at the end of Bailey on Whittier Ave., not on Philadelphia St. (the school's official address); free parking next to it |
| `downey-so` | Description and the orchestra's line (2 facts) | "Its pages don't say who plays in it or how to join" | "Check their site for who plays in it and how to join": its Musicians page couldn't be opened |
| `corona-so` | Description | "its pages give no ages, times or prices" for the Youth Conservatory | "check their site": its Conservatory page was never opened (no search returned it) |

- A side note from the re-check, also acted on: Whittier's description now says its concerts start at 3 PM, with one intermission, and end around 5 PM (its About page).
- Side notes left as they are: Whittier's Membership and Volunteer pages weren't opened (the About page says membership is in the Symphony Association, with donations), and Peninsula's competition closes December 31 (in the pull request, for Milai).

**Question for Milai: ages for a competition whose page gives none.** Whittier's Young Adult Artists' Competition states no age limits at all, only that applicants under 18 give a parent's or guardian's details. Every card needs a youngest and an oldest age, so it shows 5–99 (the floor used before, and 99 for "no limit"), and its text says the page gives none and to ask. Both checkers would rather the ages said "Check their site", which a card can't show today. Keep 5–99 with the text, or another rule? The card has the careful text until she says.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `pensym` | Its office, 916 Silver Spur Road #303, Rolling Hills Estates (on its home, season, About and Youth Orchestra pages) | Mapcarta's page for the Regal Promenade movie theater nearby (33.77194, -118.37249), settled on 2026-12-21 |
| `downey-so` | Downey Theatre, 8435 Firestone Blvd, Downey, where its concerts page says all 2026–27 concerts are | overlookmaps.com's page for the Downey Theatre at that address. The page doesn't label coordinates; these are the map center in its events link (33.93904, -118.12931). No Mapcarta page came up for the theater. Worth a look on the map. |
| `whittier-rs` | Vic Lopez Auditorium on the Whittier High School campus, where it rehearses and plays (its Maps & Directions page) | Mapcarta's page for the Vic Lopez Auditorium (33.98091, -118.04365), which puts it 410 feet east of Whittier High School |
| `corona-so` | Northpoint Church, 988 West Ontario Avenue, Corona, where its next concert is | the map embedded in the church's own Location page (about 33.857516, -117.58255). No Mapcarta page came up for the church. |

**Judgment calls (Milai can flip any of these)**

1. **All four are typed community,** the queue's guess. No page of theirs says whether players are paid. Downey's site calls it "one of the best metropolitan orchestras in Southern California", so professional would also be fair there; its level is Advanced.
2. **Peninsula Symphony's pin is its office, not its concert hall.** Its concerts are at Redondo Union High School, where Beach Cities Symphony is pinned; the office (settled 2026-12-21) keeps the two pins apart, and the card says where the concerts are.
3. **Peninsula Symphony's youth orchestra is in the description only.** Its page (young musicians through age 18 who play an orchestral instrument; a Los Angeles Harbor College Extended Education course) gives no dates, so it isn't listed as a group, and the card says to ask whether it is running this year.
4. **Competitions as groups,** as for Thousand Oaks Philharmonic and Burbank: Peninsula's Edith Knox competition shows 5–24 (under 25 on June 1, 2027; 5 is the floor used before), Whittier's Young Adult Artists' Competition 5–99 (the question above).
5. **Ages 18–99** for Downey and Corona, and for the orchestras themselves at Peninsula and Whittier: no page gives a minimum age, and each card says so (Downey's: check their site for any age limits).
6. **Instruments.** Peninsula shows strings, winds, brass and percussion (it grew to "a full symphonic ensemble"; its youth orchestra is for anyone who plays "an orchestral instrument"). Downey, Whittier and Corona show none, because their pages don't name sections. Whittier's 2027 competition is for strings and voice, and its audition line says so; its Instruments row stays empty, as for the Southern California Philharmonic (Milai's open question from 2026-12-18).
7. **No soloists' names.** Young competition winners aren't named (Whittier's January soloist), and neither are guest soloists whose pages don't say they are adults (Peninsula's February 28 violinist, Downey's April 10 pianist).
8. **Corona's only concert has no title, time or price yet.** The card calls it "Concert (details to come)" and points to its concerts page; its season line is the "save the date".
9. **Whittier's rehearsal line is a place only:** the Vic Lopez Auditorium, unless noted otherwise. Days and times aren't posted.
10. **Downey's title for April 10** ("Beethoven's Fifth and Chopin's Second Piano Concerto") describes the program; its page gives the concert no title.
11. **Corona's Youth Conservatory sign-up site** (coronasymphonyorchestra.coursestorm.com) counts as its own page: the orchestra's site links its Youth Conservatory, and the sign-up site is the Corona Symphony Conservatory's, linking back to the orchestra.

**Where pages are old or disagree**

- **Four pages could only be read as copies saved on 2026-12-21:** Downey's concerts page, Whittier's competition and concerts pages, and Peninsula's Youth Orchestra page.
- **Downey's concerts page** says all 2026–27 concerts are at the Downey Theatre, but lists its August 5 concert in Furman Park. The season picture on its home page is still labeled "25-26".
- **Downey's Musicians page** couldn't be opened: its address sends the reader back and forth between http and https.
- **Downey's daytime concerts** for third graders (October 22) and fifth graders (April 8, 2027, joined by students of Downey and Warren high schools) are not open to the public; the card mentions them without dates.
- **Whittier's Upcoming Concerts page** still shows January 26, 2025 (and a May 3, 2026 garden tour); its home page has the 2026–27 concerts. The card follows the home page.
- **Whittier's About page** says it has given free concerts for "more than 95 years", but dates its start to 1932. The card gives the founding story, not the number.
- **Peninsula's Youth Orchestra page** calls the group both "Peninsula Symphony Youth Orchestra" and "Peninsula Youth Symphony Orchestra".
- **Corona's home page** describes an October 12, 2024 concert as its newest; the "save the date" for March 20, 2027 is newer (page changed December 13, 2026). Its concert archive needs JavaScript and couldn't be read.
- **Corona's sign-up site** lists a "September 2026" course, but that page failed to open, and no search returned the orchestra's /conservatory/ page.

**Still needs confirmation** (shows as "Check their site")

- **Peninsula Symphony** — rehearsals; commitment; dues; how to join; financial aid; whether its youth orchestra runs this year, and when.
- **Downey Symphony Orchestra** — who plays and how to join; rehearsals; commitment; dues; financial aid.
- **Whittier Regional Symphony** — rehearsal days and times; how to join; commitment; dues; financial aid; the competition's age limits.
- **Corona Symphony Orchestra** — the March 20 concert's time, program and price; how to join; rehearsals; commitment; dues; financial aid; the Youth Conservatory's ages, times and prices.

**Checked, not written up** (four is the day's limit)

- **Sea Coast Symphony** — playing: [Pops Concert June 12, 2027](https://seacoastsymphony.com/), 7:30 PM at San Juan Hills High School. Now `next`.
- **South Coast Symphony** — playing: [its season page](https://www.southcoastsymphony.org/season) says the 2026–2027 season "is already underway"; no dated concerts on that page. Now `next`.
- **Moorpark Symphony Orchestra** — playing: [2026–27 season](https://www.moorparksymphony.com/tickets), with concerts March 13 and May 15, 2027 still to come. Now `next`.
- **Hollywood Philharmonic** — still `next (check activity)`: two searches found no page of its own.

**How the run went.** 55 web look-ups of the 85 allowed. No permission card came up. Searches limited to the group's own site found pages that plain searches missed (Downey, Whittier, Corona, and today's activity checks). For next runs: Temecula Valley Symphony and La Mirada Symphony are first in line, then Sea Coast, South Coast and Moorpark.

### 2026-12-23 — 4 drafted, 1 on hold · published 2026-12-29 (Milai: "Ok and publish")

**Temecula Valley Symphony** (`temecula-vs`), **La Mirada Symphony** (`la-mirada-symphony`), **Sea Coast Symphony** (`sea-coast-symphony`) and **South Coast Symphony** (`south-coast-symphony`). All four show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-23, except Sea Coast's season line, read from a copy of its home page saved on 2026-12-22, which carries that date.

**The second check.** A separate Claude compared 39 facts with 21 saved pages: 37 matched, 1 was overstated and 1 was wrong, and both were changed to its wording. Checked again in the final wording: 39 of 39 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `la-mirada-symphony` | Description (wrong) | "This season runs from chamber music in January" | "The rest of this season runs from…": the season opened with *The Phantom of the Opera* on October 22, 2026 |
| `sea-coast-symphony` | Description (overstated) | "The only concert its site lists so far" | "The only upcoming concert on its home page": no other page of its site was read |

- A side note, also acted on: Temecula's group line now says its 2022–23 audition page was for volunteer openings and asked new players to attend every rehearsal and concert.
- Side notes left as they are: Temecula's ticket prices (judgment call 6) and its founding year (below).

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `temecula-vs` | Golden Bears Theater, Temecula Valley High School, 31555 Rancho Vista Road, Temecula: the first of the five halls on its Venue & Parking page. Its only address is a P.O. Box, and its rehearsal places move. | Mapcarta's page for Temecula Valley High School (33.50103, -117.11656) |
| `la-mirada-symphony` | La Mirada Theatre for the Performing Arts, 14900 La Mirada Boulevard (the address on Cinema Treasures' page for it), where all its concerts are. Its only address is a P.O. Box. | Mapcarta's page for La Mirada Towne Center (33.89668, -118.00673) says the theatre is 860 feet west of it, so the pin is moved that far west (33.8967, -118.0096). No map page for the theatre itself came up. Worth a look on the map. |
| `sea-coast-symphony` | San Juan Hills High School, 29211 Stallion Ridge, San Juan Capistrano (Wikipedia's address), where its only posted concert is. Its only address is a P.O. Box in Dana Point, a few miles away; the card's area says Dana Point. | Wikipedia's page for the school (33.50139, -117.62250, read as a copy saved 2026-11-23) |
| `south-coast-symphony` | Coast Hills Auditorium, 5 Pursuit, Aliso Viejo, where its venue page says its 2026–27 concerts are | churcheslist.com's coordinates for Coast Hills Community Church, at the same address (33.552815, -117.72557) |

**Judgment calls (Milai can flip any of these)**

1. **South Coast Symphony is typed professional.** The queue had guessed community. Its Orchestra page says "Our professional 65-member orchestra", so tuition and financial aid are hidden, as for other professional orchestras.
2. **The other three are typed community.** Temecula's and La Mirada's own pages call them community orchestras. Sea Coast's pages don't say whether its players are paid; community was the queue's guess.
3. **All four are pinned where they play** (as Burbank, Downey and Corona were): none gives a street address of its own. Temecula's hall is one of five it uses.
4. **Ages 18–99** for all four: no page gives a minimum age, and each group line says so.
5. **Temecula's audition page is from the 2022–23 season.** Rehearsals and commitment show "Check their site" (pointing to that page); the group line says what the page said then (volunteer openings, Thursday-evening rehearsals in Temecula and Murrieta, every rehearsal and concert). Its instruments come from that page's list of openings, and the group line says so.
6. **Temecula's ticket prices are not on the card.** Its Ticket Information page (changed October 29, 2025) lists $35 for adults, $30 for seniors and military, $20 for students under 25, and free entry for children under 12, but names no season. The concerts say "Check their site". The checker noted the prices too; showing them in words with that date would be the alternative.
7. **Temecula's "Saturday, March 3" concert is not in the concert list** (March 3, 2027 is a Wednesday); the description mentions it and says to check the date.
8. **Temecula's March 14 start time:** its home page prints "a5 2:00 PM" and its calendar gives none, so the card quotes it and says to check.
9. **No soloists' names:** La Mirada's guitarist, South Coast's singers and guest conductor, and the young competition players are not named.
10. **South Coast's Young STARS of the Future competition is not listed as a group or audition:** its page showed no text, so no ages, dates or rules were found. The March 20 concert carries its name, and the description says to check their site for how to enter. Its Koncerts for Kids (free November school concerts for fourth graders, through the schools) are in the description only.
11. **La Mirada's May 16 concert** features winners of the MTAC Whittier Branch Concerto Competition, which another group runs; it is not listed as an audition.
12. **The Temecula Valley Youth Symphony** (`tvys`, already live) stays its own listing; the Temecula Valley Symphony's description points to it.

**Where pages are old or disagree**

- **Temecula's About page** (changed December 12, 2025) says it started in 1999 as the Inland Valley Symphony, but its home page calls 2026–27 its 31st season, which would mean an earlier start. The card gives no founding year.
- **Temecula's Venue & Parking page** (September 2025) lists five halls without saying which concert is where, and no 2027 concert names a place yet. Its events export page showed the same text as its home page.
- **La Mirada's pages** give both 1963 and 1964 for its founding; the card says so. Its About page could only be read as a copy saved October 30, 2026; only its founding story is used.
- **Sea Coast's home page** and **South Coast's Season page** could only be read as copies saved on 2026-12-22.
- **South Coast's newer Venue and Young STARS pages** showed no text. Its older venue.html page has this season's hall and address. Its May 15 concert is marked "Date Change", without the earlier date.

**Still needs confirmation** (shows as "Check their site")

- **Temecula Valley Symphony** — each concert's place, program and price; March 14's start time; the "March 3" date; rehearsals, commitment and how to join this season; dues; financial aid; the Young Artist Competition's 2027 dates and ages.
- **La Mirada Symphony** — how to join; rehearsals; commitment; dues; financial aid.
- **Sea Coast Symphony** — who plays and how to join; the June 12 program and ticket price; rehearsals; commitment; dues; financial aid.
- **South Coast Symphony** — ticket prices; how players join; rehearsals; commitment; the Young STARS competition's ages, dates and rules.

**Checked, not written up** (four is the day's limit)

- **Orchestra Nova LA** — playing: [2027 concerts on its own site](https://www.orchnovala.org/concerts), February 20 and May 22 at Mt. Olive Lutheran Church in Santa Monica, April 10 at the Broad Stage. Its office address in Culver City looks like a mailbox. Now `next`.
- **Tesserae Baroque** — playing: [2026–2027 concerts on its own site](https://tesseraebaroque.org/concerts/), February 13 in Pasadena, April 2 at the Colburn School's Zipper Hall, May 30 in Beverly Hills. An early-music group with no size given; check that it counts as an orchestra. Now `next`.
- **Hollywood Philharmonic** — now `hold`: a third search found no page of its own; it appears only in the state association's member directory.
- **Moorpark Symphony Orchestra** — not checked again (checked 2026-12-22); still `next`, first in line.

**How the run went.** 56 web look-ups of the 85 allowed. **One permission card came up**, and it was withdrawn unanswered after a wait: a page opened from a search result (Wikipedia, for Temecula Valley High School) redirected from www.wikipedia.org to en.wikipedia.org, and opening the redirected address asked for permission. The pin came from Mapcarta instead. For next runs: never open an address that a redirect gives; search again for the page. Searches limited to the group's own site found every page used today. Only three `next` rows are left in Stage 1 (Moorpark, Orchestra Nova LA and Tesserae Baroque), so the next run will also sweep for new Southern California names (EXPANSION-PLAYBOOK.md §3), youth first.

### 2026-12-24 — 3 drafted, 0 on hold · published 2026-12-29 (Milai: "Ok and publish")

**Moorpark Symphony Orchestra** (`moorpark-so`), **Orchestra Nova LA** (`orchestra-nova-la`) and **Tesserae Baroque** (`tesserae-baroque`), the last three `next` rows in Stage 1. All three show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-24. Orchestra Nova LA's and Tesserae's concerts pages could only be read as copies saved on 2026-12-23; their concerts come from those pages, but no verified fact rests on them (their home pages, read today, list the same concerts).

**The second check.** A separate Claude compared 33 facts with 13 saved pages: 27 matched and 6 were overstated, and all 6 were changed. A second look at the new wording found 4 more overstated (two group lines no longer said that no page gives a minimum age), and both lines were changed. A last look, after the guest performers' names came off (judgment call 9): 33 of 33 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `moorpark-so` | Description | "Its recent concerts were at Moorpark Presbyterian Church (September 2025) and Walnut Canyon Auditorium (December 2024)" | "Event pages from earlier seasons list concerts at…": its October and December 2026 concerts came later, and no page says where they were |
| `moorpark-so` | Description and the orchestra's line (2 facts) | "Its pages don't say who plays in it or how to join" | "Check their site for who plays in it and how to join": its Members and Musicians pages weren't opened. The orchestra's line now also says that its home, concerts and event pages give no minimum age (second look) |
| `orchestra-nova-la` | How to join | "To ask for an audition, email…" | "To ask about joining, email…", with the page's own words: "Auditions may be requested on occasion" |
| `orchestra-nova-la` | The orchestra's line | "its volunteer musicians include youth" | "its mission is to support volunteer musicians, 'including youth'" |
| `tesserae-baroque` | Kind of group and place | Beverly Hills | Los Angeles: its pages call it "a Baroque ensemble in Los Angeles"; Beverly Hills is one of its halls (the pin stays there, below) |
| `tesserae-baroque` | The ensemble's line | "Its pages don't say how players join or give a minimum age" | "Its home, concerts, contact and musicians pages give no minimum age; check their site for how players join": its About page wasn't opened (second look) |

- Also cut for the same reason: Tesserae's description no longer says "Its pages don't give ticket prices"; each of its concerts says "Check their site" for the price.
- Side notes left as they are: Orchestra Nova LA's About page speaks of "affordable concerts" while its home page says "free" (the card says "Its home page calls its concerts free; check their site for tickets"); its mission mentions youth, but the card shows 18–99 and says to ask about a teen (judgment call 8); Tesserae's annual fundraiser, March 20, 2027 in South Pasadena with details to come, isn't listed as a concert; Moorpark's October 3 and December 12, 2026 concerts have passed, and no page says where they were.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `moorpark-so` | Moorpark Presbyterian Church, 13950 Peach Hill Rd, Moorpark, where its newest concert with a place on its pages was (September 27, 2025). Its only address is a mailing address with a suite number in Camarillo (340 Rosewood Ave, Suite J), and its 2027 concerts have no place yet. | churcheslist.com's coordinates for that address (34.271927, -118.867529) |
| `orchestra-nova-la` | Village Church, 343 South Church Lane, Los Angeles, where its Join page says it rehearses. Its office address in Culver City has a unit number (Unit 766), and its concerts are in Santa Monica. | devout.org's page for Village Church-Westwood Lutheran at that address. The page doesn't label coordinates; these are the destination in its "Get directions" link (34.0675157, -118.4627575). No Mapcarta page came up for the church. Worth a look on the map. |
| `tesserae-baroque` | All Saints' Episcopal Church, Beverly Hills, where two of its 2026–27 concerts are (November 22 and May 30) | Mapcarta's page for All Saints Episcopal Church, which puts it near Beverly Hills and Rodeo Drive (34.07084, -118.40591). The page gives no street address. |

**Judgment calls (Milai can flip any of these)**

1. **Orchestra Nova LA is typed community.** The queue had guessed professional. Its About page calls it a community orchestra of volunteer and emerging professional musicians, so its card shows dues (no membership fee; a yearly tax-deductible donation is expected) and financial aid ("Check their site").
2. **Moorpark is typed community** ("Your Community Orchestra", says its home page). **Tesserae is typed professional,** the queue's guess: its pages don't say whether its players are paid.
3. **Tesserae Baroque counts as an orchestra.** Its pages call it a Baroque ensemble; its 2023–24 musicians page lists 17 players, and this season runs from Bach's Musical Offering, for a few players, to Monteverdi's 1610 Vespers. Same call as Bach Collegium San Diego (2026-12-21). Milai can drop it.
4. **Tesserae is pinned where it plays, not at its contact address.** Its Contact page gives a street address in Altadena, with nothing to say that it rehearses or plays there, so a pin there could send a family to the wrong place. This season its halls are in Beverly Hills (two concerts), Pasadena and downtown Los Angeles.
5. **Moorpark's pin is a church from last season,** as Burbank's was a hall from its March 2026 concert: no page gives a 2026–27 place, and its only address is a mailing address in Camarillo. Its description names both halls from earlier seasons. Its area says Moorpark (the queue had Camarillo).
6. **Moorpark's ticket price shows "From $10"** on both 2027 concerts: its concerts page lists, with this season's dates, adults $20, seniors 65 and over and military or first responders $15, students with ID $10, and children 12 and under free. Each concert's line gives the whole list, as for Channel Islands, where kids also get in free. Its September 2025 event page had lower prices (adults $15, students 13–18 $5).
7. **Orchestra Nova LA's audition line** shows "Dates: check their site": its Join page lists openings for viola, double bass, bass clarinet, oboe, English horn and harp and says "Auditions may be requested on occasion", with no dates. Its Instruments row is empty, because its pages name only the openings (as for the Southern California Philharmonic, Milai's open question from 2026-12-18).
8. **Ages 18–99 for all three:** no page read gives a minimum age, and each card says so. Orchestra Nova LA's card says to ask about a teen, as Orchestra Santa Monica's does.
9. **No guest performers' names,** as on the drafts of 2026-12-22 and 2026-12-23: Orchestra Nova LA's two singers and the host of its April concert, and Tesserae's two guest directors, aren't named (Tesserae's April title is shortened to "Music worth 1000 words" for that reason). Music directors and founders are named, as on other cards.
10. **Moorpark's two concerts** are listed as "Concert (details to come)", as for Corona and Temecula.

**Where pages are old or disagree**

- **Moorpark's home page** has nothing newer than June 2026; its newest news post is from March 2024 and its poster gallery ends in 2025. Its concerts and Concert Program pages carry the 2026–27 dates, and its concerts page says "No events at the moment" where events would be listed.
- **Moorpark's two event pages** used for the pin are from September 2025 and December 2024.
- **Orchestra Nova LA's ticket links** all lead to a page named "inactive-tickets", and its April 10 program is "TBA".
- **Tesserae's Contact and 2023–24 musicians pages** are older (© 2025; a 2023–24 roster). Only its address, founders and roster size come from them.

**Still needs confirmation** (shows as "Check their site")

- **Moorpark Symphony Orchestra** — times, places and programs of the March 13 and May 15 concerts; who plays and how to join; rehearsals; commitment; dues; financial aid.
- **Orchestra Nova LA** — ticket prices, or whether tickets are needed; audition dates; financial aid.
- **Tesserae Baroque** — ticket prices; how players join; rehearsals; commitment.

**The sweep for new Southern California names** (Stage 1's `next` rows ran out today; `EXPANSION-PLAYBOOK.md` §3, youth first). Twelve new rows, 44 to 55 in the queue:

- **Activity-checked:** **Los Angeles Youth Philharmonic** (`next`: 2026–27 auditions on its own site, grades 5–12 and college students. It charges a $100 application fee and $450 per concert and takes players from anywhere, so the write-up should find out whether it is a standing orchestra or concerts players pay to join). **New Hope Orange County Orchestra** (a free, no-audition string orchestra for kids at New Hope Presbyterian Church in Anaheim; news stories from December 2024 give ages 9 to 20; no dated 2026–27 page yet). **Harmony Project** (free summer 2026 camps in Los Angeles; check that it runs an orchestra). **Jr. Philharmonic Orchestra of California** (its audition page couldn't be read).
- **Names only, not yet checked:** LA Sinfonietta Junior & Youth Orchestra; from El Sistema USA's member list (May 2024), Angelica Center for Arts and Music, Watts Willowbrook Conservatory, Global Arts Corporation, the City of Oxnard's program, MUSICA! (Riverside) and Renaissance Institute of Music (Oceanside); and the Orchestra Collective of Orange County (community or professional; events in April 2026). The list's "Glendale Youth Symphony" is probably the Glendale Youth Orchestra already listed; its Riverside Arts Academy, San Diego Youth Symphony and YOLA are listed too.
- **Searched, nothing new:** youth orchestras in Los Angeles, Orange County, San Diego County, the Inland Empire and Ventura County, the South Bay and Long Beach, north San Diego County, and El Sistema programs in Oxnard; fsyo.org turned out to be Florida's youth orchestras. **Not swept yet:** college orchestras that take community players, county arts council lists and school-district music pages.

**How the run went.** 64 web look-ups of the 85 allowed. **One permission card came up, by mistake:** a news article's address was typed with an extra word ("open-to-all" instead of "open-all") instead of being copied from the search result. It was withdrawn unanswered after about five minutes; nothing else waited on it, and the page opened at once from its exact address after a new search. For next runs: copy every address exactly as the search gives it. One page (the Jr. Philharmonic's) sent the reader from https back to http; that redirect wasn't followed. Searches limited to the group's own site again found every page used for the three write-ups. Next in line: Los Angeles Youth Philharmonic, then the `next (check activity)` rows, youth first.

### 2026-12-25 — 1 drafted, 6 on hold, 1 dropped · published 2026-12-29 (Milai: "Ok and publish")

**Los Angeles Youth Philharmonic** (`la-youth-phil`), the only one of the eight rows checked today that shows this season on its own pages. `lastVerified` and every `asOf`: 2026-12-25. Its Rehearsal Schedule could only be read as a copy saved on 2026-12-14; it is for summer 2026 and is used only for where it rehearsed then (the description and the pin).

**The second check.** A separate Claude compared 16 facts with 6 saved pages: 14 matched and 2 were overstated, and both were changed. A second look at the new wording and a last look after one more sentence changed: 16 of 16 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `la-youth-phil` | Audition details | the lowest playing level wasn't given | "Players need at least its Playing Level 5–6 (its own scale) for the orchestras and bands; piano and organ take only levels 9–12" |
| `la-youth-phil` | Orchestra 1 | ages 13–18 | ages 13–22, and "College students (typically 19–22) can audition for the orchestras too": its page says "mainly high school", with no upper age |

- Side notes, also acted on: the commitment line says the choirs sing only the first two concerts; the description now names the chamber music series after the summer, at Carnegie Hall in New York and the Colburn School (dates "TBD after the Summer Season"), so families know it may mean travel; voice is off the audition line, because the Symphony Chorus takes adults and its dates are marked "or TBA".
- Side note left as it is: the audition line doesn't list voice, though singers audition for its choirs. The card is for its orchestras; the description names the choirs.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `la-youth-phil` | Holliston United Methodist Church, 1305 E Colorado Blvd, Pasadena: one of its two rehearsal places in summer 2026 (for the August concert). Its pages give no street address of its own and no default rehearsal place ("typically a school or church in Pasadena or Downtown Los Angeles", sent only to accepted players), and its concerts are at Walt Disney Concert Hall, where the LA Phil's pin already is. Pasadena Christian School, 1492 N Garfield Ave, held more of the 2026 rehearsals, but the only coordinates found for it (TopoQuest's USGS place record, also on latlong.net: 34.181395, -118.160072) sit about a mile west of Garfield Avenue, so they weren't used. | Wikipedia's page for Holliston Church at 1305 East Colorado Boulevard (34.146618, -118.123264, read as a copy saved 2026-09-04) |

**Judgment calls (Milai can flip any of these)**

1. **It's a summer program, not a weekly orchestra: keep it or drop it?** Players audition by video, choose one or more of three summer concerts and pay $450 for each, plus a $100 application fee; each concert has its own few days of long rehearsals that week. It takes students from anywhere. Its About page calls it "an independent youth music organization", and its Donate page says it is a California nonprofit. It is written up so it's ready either way, and the card says plainly how it works. Milai can drop it.
2. **Typed youth.** Its two orchestras are "mainly high school" and "mainly middle school and upper elementary"; college students can audition too.
3. **No concerts listed.** All three 2027 concerts are "TBD" (June at Walt Disney Concert Hall, then July and August), so none can go on the concert board yet; the description names the months. No ticket prices were found.
4. **Ages 10–22:** grades 5 to 12 become ages 10 to 18, and its audition page puts college students at "typically ages 19–22". Below grade 5, only piano, violin, cello and voice students at its top playing levels may apply; the audition note says so.
5. **Financial aid shows "Available":** its audition page offers "Limited" aid and scholarships, case by case, as funds allow; the tuition line says so.
6. **Its bands and choirs aren't listed as groups** (an orchestra map); the description names them. Its piano concerto competition (deadline December 23, 2026, results January 15, 2027) isn't listed either.
7. **The orchestras' levels** (Advanced, Intermediate) are Tutti's labels for its own playing levels 9–12 and 6–12, which its Wind/Percussion page matches to RCM and ABRSM grades.

**Where pages are old or disagree**

- **Its Rehearsal Schedule** is for summer 2026 (page changed June 10, 2026) and was read as a copy saved December 14, 2026. Used only for the 2026 rehearsal places.
- **Its Wind/Percussion page** was last changed April 2, 2024; only its list of sections (woodwind, brass, percussion) is used.
- **Its Performing Ensemble page** (changed September 12, 2026) says to request "the audition package" through its Contact page, while its audition page (changed November 13, 2026) has the online forms; the card follows the audition page.

**Not on the card yet** (nothing on it says "Check their site"; these simply aren't posted)

- **Los Angeles Youth Philharmonic** — the 2027 concert dates, times and places (only the June concert's hall is named) and ticket prices; the 2027 rehearsal dates and places (sent to accepted players, "typically confirmed in April or May").

**Checked, not written up** (eight checks is the day's limit)

- **New Hope Orange County Orchestra** — now `hold`: [its page on the church's site](https://mynewhopepres.org/new-hope-orange-county-orchestra/) is still the December 2024 news post (it now also shows "November 27, 2026", with no dates of its own); two searches of the church's site found no rehearsal or concert dates, and its events page couldn't be read.
- **Harmony Project** — now `hold`, for Milai: playing this year ([its sign-up page](https://www.harmony-project.org/signup) takes interest forms "for the 2026-2027 year"), but [its programs page](https://www.harmony-project.org/our-programs) and FAQ describe free lessons, an instrument to take home and "ensemble and solo performance opportunities" for K-12 students, without naming an orchestra a family can join. List it like YOLA, or wait until it names one?
- **Jr. Philharmonic Orchestra of California** — now `hold`: a search finds its home, audition, contact and "meet us" pages, but its site sends the reader from https back to http, so none could be read (the redirect wasn't followed).
- **LA Sinfonietta Junior & Youth Orchestra** — now `hold`: three searches found no site of its own; the Colburn School's calendar lists a "Hope Rising Christmas Concert" by its Debut, Youth and Junior orchestras (not opened).
- **Angelica Center for Arts and Music** — now `hold`: [its own site](https://angelicacenterforartsandmusic.squarespace.com/about) describes a free after-school and summer arts program in Pico-Union (dance, music, theatre, computer art; founded in 2010 on the El Sistema model) with spring 2026 showcases, but names no orchestra and gives no 2026–27 dates.
- **Watts Willowbrook Conservatory** — `dropped`, unless it confirms a current season: two searches found no site of its own; the newest item was an August 2023 news story (not opened).
- **Global Arts Corporation** — now `hold`: no site of its own; a search found only a fundraising page, a GuideStar profile and state arts grant records (none opened).

**How the run went.** 36 web look-ups of the 85 allowed; no permission card came up. One redirect wasn't followed (the Jr. Philharmonic's site, https back to http), and one page failed at its own site (New Hope's events page). Only one write-up today: the other seven rows had no current season on their own pages or no page of their own. Next in line: rows 52–55 (the City of Oxnard's program, MUSICA!, Renaissance Institute of Music and the Orchestra Collective of Orange County), all `next (check activity)`. After them Stage 1 has no `next` rows left, so that run sweeps the parts of `EXPANSION-PLAYBOOK.md` §3 not swept yet (college orchestras that take community players, county arts council lists, school-district music pages), youth first.

### 2026-12-28 — 1 drafted, 3 on hold, 3 dropped · published 2026-12-29 (Milai: "Ok and publish")

**Grossmont Symphony Orchestra** (`grossmont-so`), the only one of the eight rows checked today that shows this season on its own pages. `lastVerified` and every `asOf`: 2026-12-28. Its audition page could only be read as a copy saved on 2026-10-24; the card uses it only for the audition note ("by audition only", which its main page, read today, also says, and its older deadline).

**The second check.** A separate Claude compared 7 facts with 4 saved pages: all 7 matched, so nothing on the card changed. Its two side notes were already handled: the audition page was read as a saved copy (its source line says so), and the music department's concerts page is headed "Spring 2026 concert series" over fall 2026 dates (the card follows the orchestra's own season page).

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `grossmont-so` | Grossmont College, 8800 Grossmont College Drive, El Cajon, where all its concerts are (the Performing & Visual Arts Center, Building 22, is on that campus). Its pages give no rehearsal place. | Mapcarta's page for Grossmont College at that address (32.816317, -117.006011). A Wikipedia address from a search moved to another host and wasn't followed; a Wikipedia mirror showed no coordinates. |

**Judgment calls (Milai can flip any of these)**

1. **Typed collegiate.** A community college orchestra whose main page says its members are "music and non-music majors, music teachers, and talented musicians from the community". Same call as Palomar.
2. **No concerts on the card.** Its three fall 2026 concerts (September 18, October 30, December 18) are over, and neither its own concert page (dated October 6, 2026) nor the department's (dated November 10, 2026) lists spring 2027 yet. The description names the fall dates as past.
3. **The season row says "Fall 2026 concert season",** its own page's words; the description adds that no spring 2027 concerts are posted yet.
4. **Ages 18–99:** no page gives a minimum age; the group line says to ask the director about a teen, as on Palomar's card.
5. **Audition dates say "Check their site":** its audition page still reads "Video auditions for new members will be due on or before January 29, 2025". The note gives that date as an older round and sends families to the music director, Hernan Constantino. His address on that page is a personal Gmail, so the card says "contact on that page" instead of printing it.
6. **Instruments row left empty:** its pages don't name the orchestra's sections (the same open question as Milai's #14 in the pull request).
7. **Its "String Outreach Program"** is named on its main page with no details, so it isn't on the card. Worth a look in a later run: it may be for young players.

**Where pages are old or disagree**

- **Its audition page** still shows the January 2025 deadline (footer © 10/6/26), read as a copy saved October 24, 2026.
- **The department's concerts page** is headed "Spring 2026 concert series" but lists September to December 2026.

**Still needs confirmation** (shows as "Check their site")

- **Grossmont Symphony Orchestra** — rehearsals; commitment; tuition or class fees; financial aid; audition dates; instruments. Not posted yet: spring 2027 concerts.

**Checked, not written up** (eight checks is the day's limit)

- **El Sistema program of the City of Oxnard** — `dropped`, unless it confirms a current season: one search on 2026-12-24 and two today found no page for it.
- **MUSICA!** — now `hold`: three searches found only fundraising pages on gofundme ("MUSICA! Small Towns Big Expectations", "Makingmusica Inc") and an Idyllwild Town Crier story, none opened. Still unknown what it runs and where.
- **Renaissance Institute of Music** — `dropped`, unless it confirms a current season: three searches found no page for it.
- **Orchestra Collective of Orange County** — now `hold`: no page of its own that a search returns (four searches). The state arts council's [grantee page](https://arts.ca.gov/grantee/orchestra-collective-of-orange-county/) (one grant, 2019–20) describes a collectively run orchestra giving 5–8 concerts a year, with a mailing address in Covina and an email at ocofoc.org. A search for ocofoc.org didn't return it, so it wasn't opened. Milai could look at it in a browser.
- **Pacific Vision Youth Symphony** (new, row 56; the Asia America Youth Orchestra's name since 2019) — `hold`: two searches found no site of its own, only the City of Torrance's event calendar and Discover Torrance listings for its concerts there (not opened).
- **Pasadena Conservatory of Music** (new, row 57) — `next (check activity)`: [its strings page](https://pasadenaconservatory.org/departments/strings/) (changed October 27, 2026) lists 2026–27 Suzuki group classes from age 4 and two adult string ensembles, but no orchestra for young players. Its chamber music page (not opened) is next.
- **CSUB High School Honor Orchestra** (new, row 58) — `dropped`, Milai can flip it: [its page](https://www.csub.edu/music/csub-high-school-honor-orchestra.shtml) describes a yearly three-day honor orchestra (the 4th was October 1–3, 2026; $35) for high school string players in good standing with their school music program and recommended by their orchestra director.

**The sweep for new Southern California names** (Stage 1's `next` rows ran out today; `EXPANSION-PLAYBOOK.md` §3, the parts not swept before, youth first). Eighteen new rows, 56 to 73 in the queue:

- **Youth:** Pacific Vision Youth Symphony, Pasadena Conservatory of Music and the CSUB High School Honor Orchestra (all three checked, above).
- **Colleges that may take community players:** Grossmont (drafted), then, names only (search results, not opened): El Camino College ("a college and community orchestra"), Santa Monica College, Glendale Community College's Symphony of the Verdugos, MiraCosta College, Santa Ana College, UC Irvine, Occidental College, Cal State Fullerton, Irvine Valley College, Pomona College, UC Riverside and CSU Bakersfield.
- **Community or professional** (names only): the San Gabriel Valley Symphony (its site has a page for a 2025 inaugural concert) and New City Sinfonia (a KPBS listing for October 18, 2026; probably San Diego).
- **Leads on listings already live** (not new rows): the Bakersfield Symphony's "Academy Fellowship" and "BSO Next" pages came up in a search (not opened). If either is for young players, it would be a line on its live listing, which needs Milai's OK first.
- **Searched, nothing new:** Kern County youth orchestras (only the honor orchestra above and the Bakersfield Symphony's own education pages came up); county arts council lists (only state grant pages came up); school-district music pages (only job postings came up); youth orchestras in the San Gabriel Valley and in Simi Valley, Camarillo, Huntington Beach, Fullerton, Chino Hills and Rancho Cucamonga; university preparatory divisions (only programs already listed). bkcm.org's youth orchestras are Brooklyn's (a look-alike).
- **Not swept yet:** the League of American Orchestras directory, and arts council directories that list member groups by name (no search found one).

**How the run went.** 40 web look-ups of the 85 allowed; no permission card came up. One redirect wasn't followed (a Wikipedia address that moved to another host), and the Orchestra Collective's likely site wasn't opened because no search returned it. Next in line: Pasadena Conservatory of Music (row 57), then the college rows 60–71, then the San Gabriel Valley Symphony and New City Sinfonia.

### 2026-12-29 — 2 drafted, 5 on hold, 1 dropped · published 2026-12-29 (Milai: "Ok and publish")

**Symphony of the Verdugos** (`symphony-of-the-verdugos`) and **Occidental Symphony Orchestra** (`occidental-so`), the two of the eight rows checked today that show this season on their own pages and say that players from outside the college can join. `lastVerified` and every `asOf`: 2026-12-29. Occidental's audition page could only be read as a copy saved on 2026-12-23; the card uses it for the audition note and the commitment line (everyone re-auditions each fall).

**The second check.** A separate Claude compared 20 facts with 6 saved pages: 14 matched, 5 were overstated and 1 wasn't on any page, all six on Occidental's card, and all six were changed. A second look at the new wording: 20 of 20 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `occidental-so` | Ages (card, group, audition) | 14–99, "14 is the usual age for ninth grade" | 18–99: no page gives a minimum age; the text says high school students have played in it as community members, so ask the director |
| `occidental-so` | Area | Eagle Rock, Los Angeles (Occidental College) | Los Angeles (Occidental College): no saved page says Eagle Rock |
| `occidental-so` | Audition window | "During the first week of each semester" | fall auditions are in orientation week (August 24 in 2026), spring ones in the first week of the spring semester, date not posted yet |
| `occidental-so` | Description | "no spring 2027 concerts are posted yet" | "check their site for spring 2027 concerts": its Concerts page wasn't read |

- Side notes, also acted on: the Occidental audition note says how viola and bass players borrow a college instrument; the Glendale audition note says to ask whether you'll register for the class and what it costs.
- Side note left as it is: Occidental's pages disagree on the weekday of the August 24, 2026 audition (Sunday on its main page, Monday on its audition page; it was a Monday), so the card gives no weekday.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `symphony-of-the-verdugos` | Glendale Community College, 1500 North Verdugo Road, Glendale, where it rehearses (Auditorium 4) and plays (the auditorium stage). | Mapcarta's page for Glendale Community College at that address (34.166891, -118.228342). Wikipedia's and Wikiwand's pages for the college gave no coordinates, and a wikipedia.org address from a search moved to another host and wasn't followed. |
| `occidental-so` | Occidental College, where its concerts (Thorne Hall) and auditions (Bird Studio) are. Its pages give no rehearsal place for this season. | Wikiwand's copy of Wikipedia's Occidental College page (34.1271, -118.2109, read as a saved copy). No page opened today gives the college's street address. |

**Judgment calls (Milai can flip any of these)**

1. **Both typed collegiate.** Symphony of the Verdugos is a 1-unit college class (Music 146 in fall, 147 in spring) whose page also calls it the Glendale College Community Orchestra, for auditioned players from all over Los Angeles County and the college's music students: the same call as Palomar and Grossmont. Occidental calls its orchestra "a student and community orchestra" that serves as the community orchestra for Northeast Los Angeles.
2. **Occidental's ages: 18–99, the checker's wording.** The draft had 14–99, as on Chapman's card: its 2025–26 roster lists high school students among its community members, and its November 2026 concert roster includes one. But no page says high school students may audition or gives a minimum age, so the card keeps 18–99, and its text says high school students have played and to ask the director. With 18–99 the age filter won't show it for a 15-year-old. Milai's call.
3. **No concerts on either card.** Their fall 2026 concerts are over (Glendale: October 4 and December 6; Occidental: November 14), and neither shows spring 2027 dates on the pages read. Glendale's page says it performs in October, December, April and June. Occidental's main page mentions a March 25 collaboration with the Pasadena Youth Symphony and the Occidental Jazz Ensemble, with no year; it isn't on the card.
4. **Glendale's instruments:** strings, winds and percussion, as its page names them. Brass isn't named, so the card doesn't list it, and a brass player using the instrument filter won't see it.
5. **Costs say "Check their site" on both.** Glendale's orchestra runs as a college class, but its page doesn't say whether players from the community register or pay. Occidental's pages don't say whether community members pay or sign up for its class (MUSC 130).
6. **Level "Advanced" on both,** Tutti's label for auditioned college orchestras. Glendale's audition is any prepared piece plus sight-reading.
7. **Names left off:** the rosters name every player, high school students among them; the cards name only the conductors.

**Where pages are old or disagree**

- **Occidental's audition page** was read as a copy saved December 23, 2026. Its main page gives the fall audition as "Sunday, August 24", its audition page as "Monday, August 24" (August 24, 2026 was a Monday).
- **Occidental's Meet the Orchestra page** is the 2025–26 roster, with features from 2020 to 2024; used only for who plays in it.
- **Glendale's calendar** covers fall 2026 only (updated November 30, 2026).

**Still needs confirmation** (shows as "Check their site")

- **Symphony of the Verdugos** — audition dates; tuition or class fees; financial aid. Not posted yet: spring 2027 concerts.
- **Occidental Symphony Orchestra** — rehearsals; what community members pay; financial aid. Not posted yet: spring 2027 concerts and audition date.

**Checked, not written up** (eight checks is the day's limit)

- **Pasadena Conservatory of Music** (row 57) — `dropped`, Milai can flip it: [its chamber music page](https://pasadenaconservatory.org/departments/chamber-music/) (changed August 28, 2026) is a 2026–27 program of small coached groups (ages 8+ and 11–18, by video audition, Mondays from August 31, 2026, $1,080 to $2,160), and its strings page has Suzuki group classes. No orchestra for young players.
- **El Camino College Symphony Orchestra** (row 60) — now `hold`: [its page](https://www.elcamino.edu/academics/divisions/fine-arts/music/ensembles/instrumental/symphony-orchestra.php) says "CONCERTS: TBA" and still names Dr. Joanna Medawar Nachef, who [planned to retire](https://www.elcamino.edu/news/el-camino-college-to-present-30th-anniversary-concert-to-celebrate-conductor-dr-joanna-medawar-nachef.php) after 2024–25 (college news, May 28, 2025). It calls itself "a college and community orchestra" but also says all members are enrolled El Camino students. Two more searches found nothing dated for 2026–27.
- **Santa Monica College Symphony Orchestra** (row 61) — now `hold`: [its orchestra page](https://www.smc.edu/academics/academic-departments/music/orchestra/index.php) (updated May 3, 2026) still shows spring 2026, and none of its pages says whether community members can join (its ensemble auditions page is from spring 2021). A Santa Monica Daily Press listing (October 30, 2026) has a November 1, 2026 concert; that isn't its own page.
- **MiraCosta College Symphony Orchestra** (row 63) — now `hold`: playing this year ([the music department's auditions page](https://miracosta.edu/academics/degree-and-certificate-programs/creative-and-applied-arts/music/auditions.html) gives an open audition on August 12, 2026 and Wednesday rehearsals), but no page of its own says whether non-students can join or gives a concert date; searches found only KPBS, Visit Oceanside and San Diego Magazine listings.
- **Santa Ana College Symphony** (row 64) — now `hold`: [its page](https://sac.edu/division/fpa/music/symphony) (an undated saved copy) is a college–community orchestra for Orange County adult players, with "no additional tuition cost" for community members, but gives no dates, and the college's [events page](https://sac.edu/music/Events/Pages/default.aspx) still shows fall 2025. A good fit once it posts a concert.
- **UC Irvine Symphony Orchestra** (row 65) — now `hold`, for Milai: playing ([February 10, 2027, free](https://www.arts.uci.edu/events/uci-symphony-orchestra-express-winter-2027)), but [its department's audition page](https://music.arts.uci.edu/node/2933) opens its ensembles to UCI students; only the Concert Choir also takes community members. Same question as the Claremont Concert Orchestra.

**How the run went.** 42 web look-ups of the 85 allowed (18 searches, 24 pages); no permission card came up. One redirect wasn't followed (a wikipedia.org address that moved to en.wikipedia.org), and nine pages came back as saved copies (the ones a card or the queue rests on are marked). Only two write-ups today: the other six rows had no dated 2026–27 page of their own, no page saying outside players can join, or no orchestra. The live database was healthy, with every migration applied. Next in line: rows 67–71 (Cal State Fullerton, Irvine Valley College, Pomona College, UC Riverside, CSU Bakersfield), then the San Gabriel Valley Symphony and New City Sinfonia.

**Milai's reply (2026-12-29, in the run's chat).** A school's own orchestra, one that doesn't audition players from outside the school, is listed as the school's orchestra, with its website and info but no audition info. That is now a standing call in `CURATION.md`, and rows 27 (Claremont Concert Orchestra) and 65 (UC Irvine) are back to `next` for the next run. Asked her whether MiraCosta (row 63), whose pages describe only a college class, should be listed the same way. Still open from her reply: whether ages would read better as school levels than as numbers, and whether "Ok" (on the Peninsula Symphony deadline) means "publish". She also asked for a suggestion on the Cloudflare branch builds.

**Milai's second reply (2026-12-29).** "Change it to 18 and up": cards now say "18 and up" (or "14 and up") wherever a range ends at 99, the data's "no upper limit"; the data and the Player age filter are unchanged. "Approved": MiraCosta (row 63) is listed as the college's own orchestra too, so it is back to `next`, and the standing call in `CURATION.md` names it. Cloudflare: she will untick the branch builds later. "Ok and publish": all 22 drafts in pull request #7 (the runs of 2026-12-18 to 2026-12-29) published, merged and loaded into the live database.

### 2026-12-30 — 4 drafted, 0 on hold

**Claremont Concert Orchestra** (`claremont-concert-orchestra`), **MiraCosta College Symphony Orchestra** (`miracosta-so`), **UC Irvine Symphony Orchestra** (`uci-so`) and **Cal State Fullerton Symphony Orchestra** (`csuf-so`). The first three are the rows Milai cleared on 2026-12-29 to list as a school's own orchestra, with no audition info; Cal State Fullerton is the next row in line, and its pages describe a college class, like MiraCosta's. All four show this season on their own pages. `lastVerified` and every `asOf`: 2026-12-30. Six of the pages they rest on came back as saved copies (Claremont's events page, December 29; MiraCosta's auditions page, December 29; UC Irvine's February 10 concert page, December 28; Cal State Fullerton's ensembles page, November 7; two undated UC Irvine pages); their source lines say so.

**The second check.** A separate Claude compared 33 facts with 13 saved pages: 30 matched, 2 were overstated and 1 wasn't on any saved page, and all three were changed. A second look at the new wording (16 facts on the two changed cards, with one more page): 16 of 16 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `claremont-concert-orchestra` | Description | "Its pages don't give ticket prices." | "Check their site for ticket prices.": its rehearsals page says prices are on a CCO Concerts page, which wasn't read |
| `miracosta-so` | Group | no word about an audition | "Players audition by the first week of classes or by appointment." |
| `miracosta-so` | Area ("Oceanside") | on no saved page | now rests on the college's [locations page](https://miracosta.edu/office-of-the-president/public-information-office/miracosta-college-locations-maps.html): its 430-seat Concert Hall is at the Oceanside Campus |

- Side note acted on: Claremont's group line now quotes its page's "varying degrees of musical expertise", next to the "Advanced" label.
- Side notes left as they are: Claremont's spring 2027 auditions (students email Prof. Cubek) and UC Irvine's fall audition days stay off the cards, as Milai asked for these rows (see judgment call 1); UC Irvine's spring 2027 concert page has ticket prices ($10 to $21) but no date, so it isn't on the card; MiraCosta's auditions page still calls August 12, 2026 its "next" open audition.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `claremont-concert-orchestra` | Scripps College, Claremont: it rehearses (usually Mondays) and plays at Garrison Theater, Scripps College Performing Arts Center, 241 East 10th Street, on that campus. | An archived copy (October 6, 2021) of Wikipedia's Scripps College article (34.103528, -117.710667). Two searches found no Mapcarta page for the theater (a MapQuest page came up; map services aren't used), and Wikiwand's copy of the article gave no coordinates. |
| `miracosta-so` | MiraCosta College's Oceanside Campus, where its Concert Hall (OC2406) is and where it rehearses on Wednesdays. | Wikipedia's MiraCosta College article (33.19000, -117.30222), the college's own point. Two searches found no Mapcarta page. |
| `uci-so` | UC Irvine, where it rehearses (MM 220A, the orchestra room) and plays its Symphony Express series (Winifred Smith Hall). | A full copy of Wikipedia's UC Irvine article at wiki.riteme.site (33.64556, -117.84250): the campus's point, not the music building's. Four searches found no Mapcarta page for the arts buildings; two Wikiwand copies and a copy of the Claire Trevor School of the Arts article gave no coordinates. |
| `csuf-so` | Cal State Fullerton. None of its pages read today gives a rehearsal place or street address. | A full copy of Wikipedia's Cal State Fullerton article at wiki.neonvagabond.xyz (33.88056, -117.88528). |

**Judgment calls (Milai can flip any of these)**

1. **UC Irvine: audition info left off, as Milai asked on 2026-12-29, though its own page now says community members can audition.** Her call came when the only page found opened the department's ensembles to UCI students. Today [the orchestra's own page](https://www.arts.uci.edu/music/ensembles/symphony-orchestra) (2026–27) says auditions "are also open to faculty, staff, and community members"; UCI students are 95% of its 65–70 players. The description says so, but the card has no audition section. Its fall 2026 auditions were September 22 (strings) and September 23 (winds, brass, percussion, harp and piano), by appointment, during Welcome Week. Question for Milai: add the audition? It would show "Closed for this round" until next fall's dates are posted.
2. **Claremont: listed as the colleges' own orchestra, but without "only its students can join".** The standing call says to write that, but [its About page](https://colleges.claremont.edu/jointmusicprogram/orchestras/about/) says community members and professional musicians from the Los Angeles area also take part. No page says how they join, so the card says that and to ask the director.
3. **Cal State Fullerton written up as the university's own orchestra** (the MiraCosta call): [its ensembles page](https://www.fullerton.edu/arts/music/students/ensembles/index.html) says string music majors must audition and register for MUS 406A and "Others may audition", without saying whether people from outside the university can. Its card is thin: no rehearsals, concerts or prices on the pages read.
4. **All four typed collegiate, ages 18–99,** each card saying no page gives a minimum age.
5. **Level "Advanced" on all four,** Tutti's label for auditioned college orchestras. Claremont's page also says it serves students "with varying degrees of musical expertise" in a friendly, non-competitive setting; its group line says so.
6. **Instruments left empty on Claremont, MiraCosta and Cal State Fullerton:** their pages read today don't name the sections (the same open question as before). UC Irvine's page names strings, winds, brass, percussion, harp and piano.
7. **No concerts on the MiraCosta and Cal State Fullerton cards:** none dated on their own pages. Their season rows say "Fall 2026", from their August 2026 audition dates.
8. **Claremont's ticket prices say "Check their site":** its events page lists none, and its CCO Concerts page wasn't read.

**Where pages are old or disagree**

- **Claremont's** About page was last changed March 7, 2026 and its rehearsals page March 9, 2026 (it says "typically" Mondays); its audition page August 11, 2026.
- **MiraCosta's** orchestra page has only two videos, the newest titled 2019; its auditions page still calls August 12, 2026 the "next" open audition.
- **UC Irvine's** spring 2027 concert page shows "Date & Time" placeholders. Its department ensembles page (an undated saved copy) reads like a choir page: it opens the department's ensembles to all UCI students by audition and names Dr. Stephen Tucker.
- **Cal State Fullerton's** orchestra audition page is gone (it shows "Page Not Found", last published April 14, 2026) and its facilities page is an empty template (May 8, 2026). Its ensembles page (last published August 31, 2026) has one jazz audition date with the year 2025 among 2026 dates.

**Still needs confirmation** (shows as "Check their site")

- **Claremont Concert Orchestra** — commitment; tuition or class fees; financial aid; ticket prices; instruments.
- **MiraCosta College Symphony Orchestra** — commitment; tuition or class fees; financial aid; instruments. Not posted yet: concert dates.
- **UC Irvine Symphony Orchestra** — what community members pay; financial aid. Not posted yet: the spring 2027 concert date and the quarterly Irvine Barclay Theatre concerts.
- **Cal State Fullerton Symphony Orchestra** — rehearsals; commitment; tuition or class fees; financial aid; instruments. Not posted yet (on the pages read): concert dates.

**Checked, not written up** (four write-ups is the day's limit; all four are playing this year and stay `next`)

- **Irvine Valley College orchestra** (row 68): [its music auditions page](https://www.ivc.edu/dept/music/auditions) (© 2026) gives Symphony Orchestra auditions on Tuesday, August 11, 2026; [its instrumental music page](https://www.ivc.edu/dept/music/instrumental) says members come from college-aged students and community members of all ages and experiences, with three years of ensemble experience. No concert dates, rehearsal times or address on either page.
- **Pomona College Orchestra** (row 69): [its 2026–27 dates](https://www.pomona.edu/orchestra/years-dates-and-repertoire) (changed October 13, 2026): free concerts at Bridges Hall of Music, 150 East 4th Street, with February 26 and 28 and April 16 and 18, 2027 still to come. [Its auditions page](https://www.pomona.edu/orchestra/auditions) (changed July 9, 2026): auditions September 5–6, 2026, sign-up sheets in the Thatcher Music Building; it doesn't say whether non-students can join.
- **UC Riverside orchestra** (row 70): [winter concerts](https://events.ucr.edu/event/winter-ucr-orchestra-2027) January 30, 2027 (8 PM) and January 31 (3 PM) at the University Theatre, $10 ($8 students and seniors, $6 children), director Ruth Charloff. Who can join not checked yet.
- **CSU Bakersfield orchestra** (row 71): [its orchestra auditions page](https://www.csub.edu/music/orchestra-auditions.shtml) (undated): fall 2026 chair placement auditions for the BC/CSUB Orchestra on Monday, August 24; rehearsals on Mondays at CSUB (Music Building Room 128) and Wednesdays at Bakersfield College (Music Building Band Room), 7:00–8:45 PM. Who can join not stated.

**How the run went.** 58 web look-ups of the 85 allowed (29 searches, 29 pages); no permission card came up. One redirect wasn't followed (MiraCosta's old performances page sends readers to the music department's home page). The pins took 21 of the look-ups: no Mapcarta page came up for any of the four campuses, and four Wikipedia copies had no coordinates. Cal State Fullerton's facilities page and its old audition page had nothing. The live database was healthy, with every migration applied (268 published listings, matching `data.json`). Next in line: Irvine Valley College, Pomona College, UC Riverside and CSU Bakersfield (rows 68–71), then the San Gabriel Valley Symphony and New City Sinfonia (rows 72–73).

### 2026-12-31 — 4 drafted, 1 on hold

**Irvine Valley College Symphony Orchestra** (`ivc-so`), **Pomona College Orchestra** (`pomona-college-orchestra`), **UCR Orchestra** (`ucr-orchestra`) and **BC/CSUB Orchestra** (`bc-csub-orchestra`), queue rows 68–71. All four show this season on their own pages. Three of them say on their own pages that community members can join (Irvine Valley College, UC Riverside, BC/CSUB), so they are written up like Occidental and Chapman, with an audition section. Pomona's page says players from the greater Claremont community play in it, but not how they join, so it is written up like Claremont, with no audition section (judgment call 1). `lastVerified` and every `asOf`: 2026-12-31. Four of the pages they rest on came back as saved copies (Pomona's dates page and both Irvine Valley College pages, December 30; BC/CSUB's auditions page, December 20); their source lines say so.

**The second check.** A separate Claude compared 44 facts with 10 saved pages: 41 matched and 3 were overstated, and all three were changed. Two of its side notes were acted on too (Pomona). A second look at the new wording (42 facts): 40 matched; the 2 overstated lines (UC Riverside) now use its wording.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `ivc-so` | Season | "Fall 2026 (its Symphony Orchestra auditions were on Tuesday, August 11, 2026)" | "Symphony Orchestra auditions listed for Tuesday, August 11, 2026 (its page names no season)" |
| `ivc-so` | Audition, last day to get in | August 11, 2026 (the card would say "Closed for this round") | none: the page gives an audition day, not a deadline, so the card says "Dates: check their site" next to the August 11 date |
| `bc-csub-orchestra` | Audition, last day to get in | August 24, 2026 | none: it is a chair placement (seating) audition and membership is open, so the card says "Dates: check their site" next to the August 24 date |
| `pomona-college-orchestra` | Group (side note) | no word on how many winds and brass it takes | qualified string, harp and percussion players aren't capped; up to three of each woodwind (usually four flutes), six horns, four trumpets, three trombones and one tuba |
| `pomona-college-orchestra` | Description (side note) | no word on late auditions | other audition times may be arranged, but late auditions may not be possible because the repertoire and assignments are set in advance |
| `ucr-orchestra` | Description and audition note (second look) | "New players audition" (added after the first check) | "Its page links to audition information. For 2025–26, auditions were on September 22, 24 and 26, 2025": only last season's page describes auditions |

- Side notes left as they are: no page read gives Irvine Valley College's city (the college's address, 5500 Irvine Center Drive, Irvine, comes from a copy of its Wikipedia article); "Advanced" isn't stated on any BC/CSUB page (judgment call 4).
- Where the checker and Tutti's own rule differ (question 2 for Milai): `CURATION.md` says that with no deadline, the last day to get in is the last audition day. The checker reads a single audition day as not a deadline. The cards take the more careful reading.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `ivc-so` | Irvine Valley College, 5500 Irvine Center Drive, Irvine (the address in an IPFS copy of Wikipedia's article, which has no coordinates). Its pages give no rehearsal place. | latitude.to's page for Irvine Valley College (33.6727, -117.7733), which links to the Wikipedia article. Two searches found no Mapcarta page. |
| `pomona-college-orchestra` | Bridges Hall of Music, 150 East 4th Street, Claremont, where it rehearses and plays. | Wikipedia's Bridges Hall of Music article (34.09722, -117.71389; read as a copy saved September 4, 2026). |
| `ucr-orchestra` | UC Riverside. Its page gives no rehearsal room; Dr. Charloff's office is ARTS 164, and last season's auditions were in the Arts Building. | kidzsearch's copy of Wikipedia's UC Riverside article (33.97556, -117.33111), the campus point. No Mapcarta page came up; HandWiki's copy had no coordinates. |
| `bc-csub-orchestra` | Cal State Bakersfield. It rehearses at both campuses (Mondays at CSUB, Wednesdays at Bakersfield College) and its pages call neither the default, so the pin is at CSUB, where its own pages and its auditions are, and the rehearsal line says the place changes. | A full copy (March 2026) of Wikipedia's CSU Bakersfield article at wiki.krisyotam.com (35.350, -119.104). |

**Judgment calls (Milai can flip any of these)**

1. **Pomona: no audition section, like Claremont.** Its main page says players from the other Claremont Colleges, other local colleges and the greater Claremont community play in it, and its auditions page says every new member auditions (September 5–6 in 2026), but no page says how someone from outside the colleges signs up. The description says all this and to ask the conductor. The same open question as UC Irvine and Claremont in the 2026-12-30 run.
2. **Irvine Valley College: ages 18 and up, though its page says "all ages".** Its page says community members "of all ages and experiences" can take part, with three years of ensemble experience, but gives no minimum age, so the card uses Tutti's no-minimum range (18–99) and says so. With it, the age filter won't show it for a 16-year-old.
3. **No "last day to get in" on the IVC and BC/CSUB auditions** (the checker's reading), so both show "Dates: check their site" instead of "Closed for this round".
4. **Level "Advanced" on all four,** Tutti's label for auditioned college orchestras. BC/CSUB's membership is open to all CSUB and Bakersfield College students and to community members, and its audition is for seating; "Intermediate" would also be defensible.
5. **UC Riverside's audition has no dates** (status `upcoming`, not `rolling`): its page says new members are admitted each fall, winter and spring quarter, which isn't year-round, so the card says "Dates: check their site".
6. **Instruments left empty on UC Riverside and BC/CSUB:** their pages don't name the sections. Irvine Valley College's page names strings, woodwinds, brass and percussion; Pomona's auditions page names every section, harp included.
7. **No concerts on three cards:** Irvine Valley College, UC Riverside and BC/CSUB show no dated upcoming concert on the pages read. UC Riverside's winter concerts (January 30–31, 2027), seen on the UCR events calendar on 2026-12-30, didn't come up in four searches today, so they aren't on the card.

**Where pages are old or disagree**

- **UC Riverside's** audition event page is for 2025–26 (September 22–26, 2025); used only to say auditions happened last season.
- **BC/CSUB's** orchestras page is undated and mentions 2025 (its 2025 chair placement page and 2025 High School Honor Orchestra); its auditions page (fall 2026) is undated too.
- **Irvine Valley College's** news story about its Performing Arts Center is from April 3, 2023 (a March 4, 2023 concert); in sources only.

**Still needs confirmation** (shows as "Check their site")

- **Irvine Valley College Symphony Orchestra** — rehearsals; commitment; tuition or class fees; financial aid. Not posted yet: concert dates and the next audition date.
- **Pomona College Orchestra** — tuition or class fees; financial aid; how players from outside the colleges join.
- **UCR Orchestra** — what community members pay; financial aid; instruments; 2026–27 audition dates. Not found today: concert dates.
- **BC/CSUB Orchestra** — what community members pay; financial aid; instruments. Not posted yet: concert dates and the spring 2027 chair placement audition.

**Checked, not written up**

- **San Gabriel Valley Symphony** (row 72) — now `next`: [its own calendar](https://sgsymphony.org/calendar) lists past concerts up to September 11 and 12, 2026 (Video Games Live Festival Concerts at the San Gabriel Mission Playhouse) and no upcoming one yet; founded in 2025 in memory of the victims of the Monterey Park mass shooting. Who plays in it not checked yet. First in line for the next run.
- **New City Sinfonia** (row 73) — now `hold`: two searches found no site of its own, only a fundraising page, a San Diego Reader band page and KPBS event listings (the newest October 18, 2026; none opened).
- **Sweep for new names** (Orange, San Diego, Ventura and Kern counties and the Inland Empire ran out of `next` rows today): six searches, youth first, found nothing new. Southern California's queue now has one `next` row left.

**How the run went.** 47 web look-ups of the 85 allowed (30 searches, 17 pages); no permission card came up. The pins took 15 of the look-ups again: no Mapcarta page came up in the three searches that asked for one, and two Wikipedia copies had no coordinates. Eight pages came back as saved copies: the four that the cards rest on (marked in their source lines) and four used only for pins. The sweep took 6 look-ups. The live database was healthy, with every migration applied. Next in line: the San Gabriel Valley Symphony (row 72); after it, Southern California's queue is empty and the runs move on to Stage 2's rows, checking `EXPANSION-200.md` first so no group is listed twice.

### 2027-01-01 — 1 drafted, 0 on hold

**San Gabriel Valley Symphony** (`sgv-symphony`), queue row 72, the last `next` row in Southern California. Typed professional: [its holiday concert page](https://www.sgsymphony.org/concerts/holiday-concert-a-san-gabriel-christmas) calls it "a professional orchestra created by working musicians and local leaders", with Henry Shin as music director. [Its own calendar](https://sgsymphony.org/calendar) (read as a copy saved December 31, 2026) shows concerts up to the Video Games Live concerts of September 11 and 12, 2026, at the San Gabriel Mission Playhouse, and no upcoming one yet, so the card is thin: no concerts, auditions or rehearsals. Its "meet the orchestra" page held only a one-line mission statement. `lastVerified` and every `asOf`: 2027-01-01. The day's other draft, the San Francisco Symphony, is logged in the Bay Area's new ledger, `UNVERIFIED-FIELDS-SAN-FRANCISCO-BAY-AREA.md`.

**The second check.** A separate Claude compared 12 facts on the two drafts with 7 saved pages: 11 matched and 1 was overstated (the San Francisco Symphony's age line), and it was changed; its two side notes on that card were acted on too (see the Bay Area ledger). All 6 facts on this card matched. Its side note here, left as it is: the holiday concert page says "Coming Soon" with no date, so it isn't clear which year it is for; the card doesn't mention that concert. A second look at the changed card: 6 of 6 matched.

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `sgv-symphony` | The San Gabriel Mission Playhouse, 320 S. Mission Drive, San Gabriel, where most of its concerts have been. Its pages give no rehearsal place; its association's address (1721 S Ninth Street, Alhambra) isn't pinned, as with Tesserae Baroque's contact address. | aroundus.com's page for the San Gabriel Mission Playhouse (34.09837, -118.10829), which gives that street address. Wikipedia's article (a copy saved November 30, 2026) and an mdwiki copy had no coordinates. |

**Judgment calls (Milai can flip any of these)**

1. **Listed though no upcoming concert is posted.** Its own calendar proves it played this season (September 11 and 12, 2026), the queue's test for writing a group up, but shows nothing after that, and its holiday concert page still says "Coming Soon" with no date. Keep it, or hold it until it posts a concert? Her call.
2. **Website** links to its calendar page, which was read, not its home page, which wasn't opened.
3. **Ages 18–99 and no instruments:** its pages give no ages or sections; the group line says so.
4. **The description names the Monterey Park mass shooting,** because its own calendar gives that as the reason it was founded.

**Still needs confirmation** (shows as "Check their site")

- **San Gabriel Valley Symphony** — rehearsals; commitment; ticket prices; how players join. Not posted yet: any concert after September 12, 2026.

**Checked, not written up:** none in Southern California. With row 72 drafted, Stage 1 of the queue has no `next` rows left; its holds are re-checked in the late-February sweep.

**How the run went.** 35 web look-ups of the 85 allowed (21 searches, 14 pages); no permission card came up. Two write-ups, not four: after row 72, every Stage 2 row still marked `next` had been looked at on 2026-12-29 (`EXPANSION-200.md`), so the run wrote up the one that could be read now (the San Francisco Symphony), re-checked four that had a reason to try again (South Valley Symphony, Yuba Sutter Symphony, Merced Symphony and the San Francisco Symphony itself; only the last passed), and set the rest to `hold` or `dropped` in the queue with the reasons given then. The pins took 6 look-ups and a sweep for new names 8: six searches, youth first (Contra Costa and Solano counties, San Benito and El Dorado counties, the San Joaquin Valley's smaller towns and the North State), one magazine page from those results, and one search to check the one new name it found, the Tulare County Youth Orchestras (now on hold). The live database was healthy, with every migration applied (268 published listings, matching `data.json`). Next in line: nothing marked `next` is left in Stages 1 and 2. Until Milai says otherwise, the runs have only the holds a person could settle (South Valley Symphony's site, the groups worth an email) and further sweeps, Oregon and Washington included; asked in the pull request whether she wants that, or a lighter level.
