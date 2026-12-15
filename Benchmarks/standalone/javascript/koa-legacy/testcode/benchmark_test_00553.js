// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const tallyPackages = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  const { Script } = vm;
  new Script(String(parsedNum)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { tallyPackages };
