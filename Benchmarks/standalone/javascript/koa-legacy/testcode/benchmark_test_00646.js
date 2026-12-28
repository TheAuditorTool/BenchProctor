// SPDX-License-Identifier: Apache-2.0

const reviewPayments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { reviewPayments };
