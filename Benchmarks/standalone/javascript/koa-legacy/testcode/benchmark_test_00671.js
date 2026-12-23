// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const stream = require("node:stream");
const Router = require("@koa/router");

const approveQuotes = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveQuotes"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const storeApproveQuotes = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveQuotes", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/quotes/approve", approveQuotes);
router.post("/quotes/approve/draft", storeApproveQuotes);
module.exports = router;
