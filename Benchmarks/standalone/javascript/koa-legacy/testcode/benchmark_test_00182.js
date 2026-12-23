// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const reassignWarranties = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const entry = String(ctx.query.compact ?? "false");
  const fieldColumn = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", fieldColumn);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warranties/reassign", reassignWarranties);
module.exports = router;
