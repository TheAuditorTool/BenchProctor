// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const duplicateDeliveries = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(ctx.query.scale ?? "1.5");
  const quoteSheet = parseFloat(String(segment));
  ctx.set("X-Scale", String(quoteSheet));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/deliveries/duplicate", duplicateDeliveries);
module.exports = router;
