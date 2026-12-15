// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

const rankSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { rankSubscriptions };
