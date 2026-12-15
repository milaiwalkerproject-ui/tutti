// Tutti — the site's only server code: a keep-awake for the database.
//
// Why: Supabase pauses a free project after about a week with too few requests.
// While it's paused, Google sign-in and Saved lists stop working (the map still
// shows listings from its built-in copy). This was found paused on 2026-12-14.
//
// What it does: four times a day (wrangler.jsonc → triggers.crons) it reads ONE
// published listing id through the same public read API the site uses, with the
// same public key as config.js. It reads nothing private and writes nothing.
//
// Pages and files are not touched: Cloudflare serves them straight from the
// static assets (and the _redirects rules) before this script ever runs. The
// fetch handler below only sees requests that matched no file or rule, and it
// hands them back to the asset server for its normal "not found" answer.

export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(keepAwake(env));
  },
};

async function keepAwake(env) {
  const base = String(env.SUPABASE_URL).replace(/\/+$/, "");
  const res = await fetch(`${base}/rest/v1/org_listings?select=id&limit=1`, {
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) {
    // Shows up as a failed run in Cloudflare → Workers → tutti → Logs.
    throw new Error(`Keep-awake read failed: HTTP ${res.status}`);
  }
}
