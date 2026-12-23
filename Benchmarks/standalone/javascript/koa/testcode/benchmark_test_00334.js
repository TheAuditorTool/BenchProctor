// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const priceLeads = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const data = userInput != null ? userInput : '';
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceLeads);
module.exports = router;
