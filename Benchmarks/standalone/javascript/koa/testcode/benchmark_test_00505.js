// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const resumeOrders = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/orders/resume", resumeOrders);
module.exports = router;
