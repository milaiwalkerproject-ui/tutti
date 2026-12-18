#!/usr/bin/env node
// Tutti — the second check. Puts every fact a parent would see on a listing next to what
// its page says, so a Claude who has not seen the writer's reasoning can compare the two
// (CHECKER-BRIEF.md). The facts come straight from data.json, so none can be left out by
// accident. The checker needs no web access: what each page says is in the notes file
// that the writer saved while opening the pages.
//
//   node scripts/check-claims.mjs --ids tophil,poway-so --notes notes.json > claims.json
//   node scripts/check-claims.mjs --answers answers.json claims.json
//
// The first command stops if a page behind a shown fact has no notes. Add --partial to
// go on without it: its facts are then listed as not checked. Leave out --ids to take
// every in_review listing. The second command exits 1 until every fact has one valid
// answer, then prints what to fix. Neither one ever changes a listing.
//
// notes.json: { "https://page": { "opened": "YYYY-MM-DD", "says": "what the page says" } }
// How the check fits into the weekday run: CURATION.md → "The second check".

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

const RESULTS = ["matches", "overstated", "wrong", "not_found"];

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}
function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    return fail(`Can't read ${path}: ${e.message}`);
  }
}
// The same page can be written with or without www, https or a last slash.
const pageKey = (url) =>
  String(url).trim().replace(/#.*$/, "").replace(/^http:/, "https:").replace("://www.", "://").replace(/\/+$/, "");

if (args[0] === "--answers") checkAnswers(args[1], args[2]);
else printClaims();

// --- 1. every fact, next to what its page says --------------------------------
function printClaims() {
  const data = readJson(join(root, "data.json"));
  const notesPath = option("--notes");
  if (!notesPath) fail("Add --notes notes.json (what each page says; see CURATION.md).");
  const notes = new Map(Object.entries(readJson(notesPath)).map(([url, n]) => [pageKey(url), n]));
  const noteFor = (url) => {
    const n = notes.get(pageKey(url));
    return n && String(n.says || "").trim() ? n : null;
  };

  const ids = args.includes("--ids")
    ? String(option("--ids") || "").split(",").map((s) => s.trim()).filter(Boolean)
    : null;
  if (ids && !ids.length) fail("--ids needs listing ids, separated by commas.");
  const orgs = data.organizations.filter((o) => (ids ? ids.includes(o.id) : o.listingStatus === "in_review"));
  const unknown = (ids || []).filter((id) => !orgs.some((o) => o.id === id));
  if (unknown.length) fail(`Not in data.json: ${unknown.join(", ")}`);
  if (!orgs.length) fail("No in_review listings to check.");

  let n = 0;
  const listings = [];
  const notChecked = [];

  for (const o of orgs) {
    const pages = new Map();
    const general = [];
    const add = (page, what, shown, asOf) => {
      if (shown == null || shown === "") return;
      const fact = { what, shown: String(shown) };
      if (asOf) fact.as_of = asOf;
      if (!page) return void general.push(fact);
      const key = pageKey(page);
      if (!pages.has(key)) pages.set(key, { page, facts: [] });
      pages.get(key).facts.push(fact);
    };
    const verified = (f) => f && typeof f === "object" && f.status === "verified";

    for (const [key, what] of [
      ["season", "Season"], ["tuition", "Tuition"], ["rehearsal", "Rehearsals"],
      ["commitment", "Commitment"], ["financialAid", "Financial aid"],
    ]) {
      const f = o[key];
      if (!verified(f)) continue;
      add(f.source, what, key === "financialAid" ? (f.value ? "Available" : "Not offered") : f.value, f.asOf);
    }
    for (const p of o.performances || []) {
      add(p.source || (p.from && p.from.source) || null, "Concert", [p.date, p.title, p.venue, p.program].filter(Boolean).join(" · "));
      if (verified(p.from)) {
        add(p.from.source, `Ticket price, ${p.title}`, p.from.value === 0 ? "Free" : `From $${p.from.value}`, p.from.asOf);
      }
    }
    for (const a of o.auditions || []) {
      if (verified(a.window)) {
        add(a.window.source, "Audition dates", a.window.value, a.window.asOf);
        if (a.opensOn) add(a.window.source, "Audition: first day to apply", a.opensOn, a.window.asOf);
        if (a.closesOn) add(a.window.source, "Audition: last day to get in", a.closesOn, a.window.asOf);
      }
      // Without verified dates, the card already says "Check their site" next to them.
      const dates = verified(a.window) ? "" : ' (Dates on the card: "Check their site".)';
      add(
        a.source || (a.window && a.window.source) || null,
        "Audition details",
        `For: ${a.instruments}. Ages ${a.ages[0]}–${a.ages[1]}.${a.note ? ` ${a.note}` : ""}${dates}`
      );
    }
    add(null, "Kind of group and place", `${o.type}, ${o.area}`);
    add(null, "Ages, whole organization", `${o.ages[0]}–${o.ages[1]}`);
    add(null, "Instruments", (o.instruments || []).join(", "));
    add(null, "Description", o.blurb);
    add(null, "Good fit if", o.goodFit);
    for (const e of o.ensembles || []) {
      add(null, "Group", `${e.name} · ${e.level} · ages ${e.ages[0]}–${e.ages[1]}${e.desc ? ` · ${e.desc}` : ""}`);
    }

    const withNotes = [];
    for (const p of pages.values()) {
      const note = noteFor(p.page);
      if (!note) {
        notChecked.push({ listing: o.id, page: p.page, facts: p.facts });
        continue;
      }
      withNotes.push({ page: p.page, opened: note.opened || null, page_says: note.says, facts: p.facts.map((f) => ({ n: ++n, ...f })) });
    }
    const others = (o.sources || [])
      .map((s) => s.url)
      .filter((url) => !pages.has(pageKey(url)) && noteFor(url))
      .map((url) => ({ page: url, opened: noteFor(url).opened || null, page_says: noteFor(url).says }));
    listings.push({
      listing: o.id,
      name: o.name,
      pages: withNotes,
      other_pages: others,
      general_facts: general.map((f) => ({ n: ++n, ...f })),
    });
  }

  // The description, ages and instruments are checked against all of a listing's pages, so say
  // which of them the checker will not see.
  const unseen = orgs.flatMap((o) => (o.sources || []).map((s) => s.url).filter((url) => !noteFor(url)).map((url) => `  ${o.id}  ${url}`));
  if (unseen.length) console.error(`Note: ${unseen.length} page(s) listed under sources have no notes:\n${unseen.join("\n")}`);

  if (notChecked.length && !args.includes("--partial")) {
    fail(`No notes for ${notChecked.length} page(s) behind shown facts:\n${notChecked.map((p) => `  ${p.listing}  ${p.page}`).join("\n")}`);
  }
  const list = { made_from: `data.json ${data.version}, ${data.generatedAt}`, total_facts: n, listings, not_checked: notChecked };
  process.stdout.write(JSON.stringify(list, null, 2) + "\n");
}

// --- 2. did the checker answer every fact? ------------------------------------
function checkAnswers(answersPath, claimsPath) {
  if (!answersPath || !claimsPath) fail("Usage: node scripts/check-claims.mjs --answers answers.json claims.json");
  const claims = readJson(claimsPath);
  const given = readJson(answersPath);
  const facts = new Map();
  for (const l of claims.listings) {
    for (const p of l.pages) for (const f of p.facts) facts.set(f.n, { ...f, listing: l.listing, page: p.page });
    for (const f of l.general_facts) facts.set(f.n, { ...f, listing: l.listing, page: null });
  }

  const problems = [];
  const seen = new Map();
  for (const a of given.answers || []) {
    if (!facts.has(a.n)) problems.push(`#${a.n} is not in the list of facts.`);
    else if (seen.has(a.n)) problems.push(`#${a.n} is answered twice.`);
    else if (!RESULTS.includes(a.result)) problems.push(`#${a.n}: "${a.result}" is not one of ${RESULTS.join(", ")}.`);
    else if (!String(a.why || "").trim()) problems.push(`#${a.n}: say what in the notes backs your answer (why).`);
    else if (a.result !== "matches" && !String(a.fix || "").trim()) problems.push(`#${a.n}: suggest a fix.`);
    seen.set(a.n, a);
  }
  for (const n of facts.keys()) if (!seen.has(n)) problems.push(`#${n} has no answer.`);
  if (problems.length) {
    console.error(`✗ The check isn't finished (${problems.length} to sort out):`);
    for (const p of problems) console.error(`  ${p}`);
    process.exit(1);
  }

  const count = (r) => [...seen.values()].filter((a) => a.result === r).length;
  const skipped = (claims.not_checked || []).reduce((sum, p) => sum + p.facts.length, 0);
  console.log(
    `✓ All ${facts.size} facts answered: ${RESULTS.map((r) => `${count(r)} ${r}`).join(", ")}.` +
      (skipped ? ` ${skipped} more were not checked (no notes for their page).` : "")
  );
  for (const a of seen.values()) {
    if (a.result === "matches") continue;
    const f = facts.get(a.n);
    console.log(`\n${a.result.toUpperCase()}  #${a.n}  ${f.listing} — ${f.what}`);
    console.log(`  Card shows: ${f.shown}`);
    console.log(`  Why:        ${a.why}`);
    console.log(`  Fix:        ${a.fix}`);
    if (f.page) console.log(`  Page:       ${f.page}`);
  }
  for (const x of given.also_noticed || []) console.log(`\nALSO NOTICED  ${x.listing} — ${x.note}`);
  for (const p of claims.not_checked || []) console.log(`\nNOT CHECKED  ${p.listing} — ${p.page} (${p.facts.map((f) => f.what).join(", ")})`);
}
