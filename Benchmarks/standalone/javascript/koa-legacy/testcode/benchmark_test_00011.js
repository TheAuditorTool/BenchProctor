// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const settleWorkorders = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleWorkorders"])).rows[0]?.value ?? "");
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const storeSettleWorkorders = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleWorkorders", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/settle", settleWorkorders);
router.post("/settle/draft", storeSettleWorkorders);
module.exports = router;
