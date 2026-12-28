// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const reopenPayments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const heading = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", heading);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/payments/reopen", reopenPayments);
module.exports = router;
