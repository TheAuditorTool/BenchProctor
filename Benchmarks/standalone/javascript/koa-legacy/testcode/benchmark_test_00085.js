// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const splitPatients = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitPatients"])).rows[0]?.value ?? "");
  const reworkItem = (sheet) => String(sheet).trim();
  const data = reworkItem(userInput);
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

const storeSplitPatients = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitPatients", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/split", splitPatients);
router.post("/split/draft", storeSplitPatients);
module.exports = router;
