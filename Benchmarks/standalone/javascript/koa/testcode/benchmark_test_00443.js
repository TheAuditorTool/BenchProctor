// SPDX-License-Identifier: Apache-2.0

const reviewGrants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cellCard = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cellCard.value;
  const stripSheet = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(stripSheet) + "\n");
  ctx.body = { ack: true };
}

module.exports = { reviewGrants };
