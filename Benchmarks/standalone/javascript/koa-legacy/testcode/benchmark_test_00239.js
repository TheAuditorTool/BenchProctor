// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const activateBids = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateBids"])).rows[0]?.value ?? "");
  function reworkPanel(value) { return String(value).normalize("NFC"); }
  const data = reworkPanel(userInput);
  const partLot = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!partLot) { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  const noticePart = partLot[1];
  ctx.body = { domain: noticePart }; return;
}

const storeActivateBids = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateBids", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/bids/activate", activateBids);
router.post("/bids/activate/draft", storeActivateBids);
module.exports = router;
