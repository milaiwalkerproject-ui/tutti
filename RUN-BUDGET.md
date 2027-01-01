# RUN-BUDGET.md — how much each weekday run does

*Milai, 2026-12-29: the weekday listings run should do less when her weekly Claude usage is
running low. A run can't see her usage limits, so it follows the level she sets here, and it
steps down by itself when this week's log shows a run that didn't finish. The scheduled task
reads this file first thing (its step 0b).*

## The level

**Level: full**

Milai changes it by replying in any run's chat ("light week", "minimal", "pause runs",
"full again") or by editing the line above. It stays until she changes it.

| Level | Stop at (web look-ups) | Orgs activity-checked | Orgs written up | When to pick it |
|---|---|---|---|---|
| full | 85 | up to 8 | up to 4 | plenty of the week's usage left |
| light | 40 | up to 4 | up to 2 | about half left |
| minimal | 15 | up to 2 | up to 1 | only a little left |
| pause | 0 | none | none | almost nothing left: the run only checks the live database |

Every write-up still gets the second check (`CURATION.md`), whatever the level. A run at
`pause` sends Milai nothing unless something needs her.

## Stepping down by itself

At the start of a run, go one level lighter (full → light → minimal) for each earlier weekday
this week that has no row in the log below: that run started but didn't finish, perhaps
because the week's usage ran out. A new week starts again at Milai's level. The run says in
its summary when it stepped down, and why.

## The log

Each run adds its row before it pushes. Weeks start on Monday (Pacific time); keep the last
four weeks.

### Week of 2026-12-28

| Date | Level used | Web look-ups | Activity checks | Write-ups | Note |
|---|---|---|---|---|---|
| 2026-12-28 | full (before this file) | 40 | 8 | 1 | |
| 2026-12-29 | full (before this file) | 42, plus 2 after Milai's reply | 8 | 2 | Milai published 22 listings |
| 2026-12-30 | full | 58 | 8 | 4 | no step-down: both earlier weekdays have a row |
| 2026-12-31 | full | 47 | 6 | 4 | no step-down: all three earlier weekdays have a row; 6 of the look-ups were a sweep for new names (none found) |
| 2027-01-01 | full | 35 | 6 | 2 | no step-down: all four earlier weekdays have a row; only 2 write-ups because no `next` rows were left after them; 8 of the look-ups were a sweep for new names (one found, on hold) |
