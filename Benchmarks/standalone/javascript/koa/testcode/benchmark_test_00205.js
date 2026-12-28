// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const closeDiscounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeDiscounts"])).rows[0]?.value ?? "");
  const adaptPart = (caption) => String(caption).trim();
  const data = adaptPart(userInput);
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

const storeCloseDiscounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeDiscounts", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/close", closeDiscounts);
router.post("/close/draft", storeCloseDiscounts);
module.exports = router;
