// SPDX-License-Identifier: Apache-2.0

const reconcileFulfillments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { reconcileFulfillments };
