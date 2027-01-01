# Tutti — Verification Ledger (San Francisco Bay Area · the weekday runs)

_Started 2027-01-01. The Bay Area's first 66 listings came from the one-time batch of 2026-12-29
(`EXPANSION-200.md` lists them, with what the writer was unsure about for each and the groups it
skipped). This file logs what the weekday runs add after that, in the same shape as
`UNVERIFIED-FIELDS-SOCAL.md`._

Every new record is `listingStatus: "in_review"`: nothing reaches parents until Milai says so. Every
verified value carries its source page and as-of date; every fact that couldn't be confirmed is
`unverified`, with no value, and shows as "Check their site". Ratings are `null` by design.

---

## Still needs confirmation, per organization

A field listed here shows as **"Check their site"** until it's confirmed.

- **San Francisco Symphony** (professional) — dates and prices for this season's concerts, the family
  concerts included; rehearsals; commitment; auditions for players.

---

## Weekday runs (from 2027-01-01)

Same rules as `CURATION.md`. One entry per run, newest last.

### 2027-01-01 — 1 drafted, 1 on hold

**San Francisco Symphony** (`sf-symphony`), the first Stage 2 row in `EXPANSION-QUEUE.md` that wasn't
listed yet. `EXPANSION-200.md` had skipped it on 2026-12-29 because its site seemed closed to automated
reading; today four of its pages opened, all as undated saved copies. The card rests on its 2026–27
season calendar (September 2026 through June 2027) and its For Families page. `lastVerified` and every
`asOf`: 2027-01-01.

**The second check.** A separate Claude compared the day's 12 facts (this card and the San Gabriel Valley
Symphony's) with 7 saved pages: 11 matched and 1 was overstated, on this card, and it was changed. Two of
its side notes on this card were acted on too. A second look at the new wording: 6 of 6 matched.

| Listing | Fact | Before | Now |
|---|---|---|---|
| `sf-symphony` | Description (ages) | "at least 5 for family programs and some film showings" | "at least 5 for most family programs and some film showings; Music for Families and Deck the Hall welcome younger children": its For Families page says children under 5 are welcome at those two |
| `sf-symphony` | Description (side note) | no word on laps | "no one may sit on a lap": the For Families page says no lap sitting is permitted anywhere in the auditorium |
| `sf-symphony` | Description (side note) | Peter and the Wolf named among the family programs, undated | the For Families page is now called undated, and Peter and the Wolf is dated to last season's Music for Families series (December 14, 2025) |

**Pins — which address was used**

| Listing | Pinned at | Coordinates from |
|---|---|---|
| `sf-symphony` | Louise M. Davies Symphony Hall, 201 Van Ness Avenue, San Francisco, where most of its concerts are. | A copy of Wikipedia's Davies Symphony Hall article at kiwix.lema.org (37.777970, -122.420646), which gives that street address. |

**Judgment calls (Milai can flip any of these)**

1. **No concerts on the card.** Its season calendar lists the 2026–27 programs month by month, but the
   days in its grid couldn't be read reliably, and the Music for Families and Lunar New Year pages that
   came up are last season's (October 2025 to February 2026). The description names its family programs
   and the age rules and says to check their site for dates. Two ticket resellers list this season's
   family dates; they aren't sources, so they aren't used.
2. **Family programs from an undated page.** The For Families page has no date and may not have loaded
   in full, so the description says what that page "describes" rather than promising each program this
   season. Of the family programs, this season's calendar still has the Lunar New Year concert to come.
3. **Ages 18–99 and no instruments:** the pages read give no ages or sections for players. The age rules
   in the description (8 and up for regular concerts, 5 and up for family programs) are for the audience.
4. **No audition section:** its pages about open positions weren't looked for today.
5. **Website:** links to its For Families page, which was read, not its home page, which wasn't opened.
6. **Its season calendar's title** reads "2024–25 Season Calendar" in the saved copy, though the file's
   name and its dates say 2026–27 (September 2026 through June 2027). The card goes by the dates.

**Where pages are old or disagree**

- The **Music for Families** page is last season's package (October 11 and December 14, 2025 and
  February 14, 2026); in sources only.
- The **Lunar New Year** page is for February 28, 2026 (the 26th), now past; in sources only.
- The **season calendar** marks two chamber music dates "subject to change" and some programs "to be
  announced".

**Checked, not written up**

- **South Valley Symphony** (Gilroy) — on hold. [Its own home page](https://southvalleysymphony.org/)
  now shows its 53rd season, 2026–2027: Saturday, March 13, 2027, 3 pm, at Gavilan College Theater, and
  Sunday, May 9, 2027, 3 pm, at Guglielmo Winery. [Its join page](https://southvalleysymphony.org/join-the-orchestra/)
  asks for string players and says rehearsals are typically on Wednesday evenings, 7:30–10 pm (no place
  given); its pages also point to a youth competition and a scholarship run through the Gilroy
  Foundation. But both pages carry unrelated foreign-language spam links, and `EXPANSION-200.md` held
  it back on 2026-12-29 for a person to look at the site first. Milai's call.
- The other Bay Area rows still marked `next` were all looked at on 2026-12-29 (`EXPANSION-200.md`):
  Harmony Project Bay Area, the Contra Costa Chamber Orchestra and the San Francisco State University
  Orchestra are now `hold` in the queue, with the reasons given there. Nothing new was looked up for
  them today.
- **Sweep for new names** (Contra Costa and Solano counties, youth first): two searches found nothing new.
