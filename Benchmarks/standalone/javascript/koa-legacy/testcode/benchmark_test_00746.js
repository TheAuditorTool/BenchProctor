// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const reopenReceipts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", listing);
  const data = decodeURIComponent(userInput);
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/receipts/reopen", reopenReceipts);
module.exports = router;
