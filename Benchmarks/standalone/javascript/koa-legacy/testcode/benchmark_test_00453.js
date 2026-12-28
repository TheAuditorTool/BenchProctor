// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const estimateTrips = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateTrips"])).rows[0]?.value ?? "");
  const card = String(ctx.query.include ?? "own");
  if (card === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", card === "all" ? "all" : "own");
  const outlineCard = new Map([["value", String(userInput)]]);
  const data = outlineCard.get("value") ?? "";
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const storeEstimateTrips = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateTrips", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/estimate", estimateTrips);
router.post("/estimate/draft", storeEstimateTrips);
module.exports = router;
