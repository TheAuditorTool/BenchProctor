// SPDX-License-Identifier: Apache-2.0

const finalizeQuotes = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  console.info("user action: " + String(parsedNum));
  ctx.body = { ack: true };
}

module.exports = { finalizeQuotes };
