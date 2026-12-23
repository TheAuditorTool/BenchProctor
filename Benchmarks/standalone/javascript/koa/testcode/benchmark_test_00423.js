// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const suspendCarriers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendCarriers"])).rows[0]?.value ?? "");
  function restateLine(excerpt) { return String(excerpt).normalize("NFC"); }
  const data = restateLine(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const storeSuspendCarriers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendCarriers", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/carriers/suspend", suspendCarriers);
router.post("/carriers/suspend/draft", storeSuspendCarriers);
module.exports = router;
