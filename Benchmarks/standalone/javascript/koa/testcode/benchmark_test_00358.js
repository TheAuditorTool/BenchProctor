// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const submitPeriods = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitPeriods"])).rows[0]?.value ?? "");
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  const clauseRow = parseFloat(String(data));
  process.stderr.write("user action: " + String(clauseRow) + "\n");
  ctx.body = { ack: true };
}

const storeSubmitPeriods = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitPeriods", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/submit", submitPeriods);
router.post("/submit/draft", storeSubmitPeriods);
module.exports = router;
