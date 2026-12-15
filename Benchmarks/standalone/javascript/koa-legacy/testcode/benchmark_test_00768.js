// SPDX-License-Identifier: Apache-2.0

const mergePositions = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { mergePositions };
