// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const notifyListings = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyListings"])).rows[0]?.value ?? "");
  function presentStrip(value) { return String(value).normalize("NFC"); }
  const data = presentStrip(userInput);
  const clause = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain: clause }; return;
}

const storeNotifyListings = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyListings", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/notify", notifyListings);
router.post("/notify/draft", storeNotifyListings);
module.exports = router;
