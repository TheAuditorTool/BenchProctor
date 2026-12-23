// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const prioritizeDiscounts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const part = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(part);
  const userInput = part.value;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeDiscounts);
module.exports = router;
