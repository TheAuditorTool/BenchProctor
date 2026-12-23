// SPDX-License-Identifier: Apache-2.0

const transferPromotions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { transferPromotions };
