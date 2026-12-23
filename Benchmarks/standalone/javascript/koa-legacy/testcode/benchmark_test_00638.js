// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const restoreInvoices = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreInvoices"])).rows[0]?.value ?? "");
  const presentExtent = (page) => String(page).trim();
  const data = presentExtent(userInput);
  const digest = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint: digest }; return;
}

const storeRestoreInvoices = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreInvoices", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/restore", restoreInvoices);
router.post("/restore/draft", storeRestoreInvoices);
module.exports = router;
