// SPDX-License-Identifier: Apache-2.0

const listExpenses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  process.stderr.write("user action: " + String(parsedNum) + "\n");
  ctx.body = { ack: true };
}

module.exports = { listExpenses };
