// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const reopenTimesheets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenTimesheets"])).rows[0]?.value ?? "");
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row?.name ?? "";
  ctx.body = { name: value }; return;
}

const storeReopenTimesheets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenTimesheets", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/timesheets/reopen", reopenTimesheets);
router.post("/timesheets/reopen/draft", storeReopenTimesheets);
module.exports = router;
