// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const tallyDiscounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyDiscounts"])).rows[0]?.value ?? "");
  const heading = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = heading.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const storeTallyDiscounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyDiscounts", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/discounts/tally", tallyDiscounts);
router.post("/discounts/tally/draft", storeTallyDiscounts);
module.exports = router;
