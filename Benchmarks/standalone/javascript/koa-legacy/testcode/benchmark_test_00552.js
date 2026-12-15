// SPDX-License-Identifier: Apache-2.0

const suspendPromotions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

module.exports = { suspendPromotions };
