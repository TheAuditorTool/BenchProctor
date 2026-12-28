// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const updatePurchases = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updatePurchases"])).rows[0]?.value ?? "");
  const panel = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(panel)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", panel);
  const elementBlock = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = elementBlock;
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const storeUpdatePurchases = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updatePurchases", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/update", updatePurchases);
router.post("/update/draft", storeUpdatePurchases);
module.exports = router;
