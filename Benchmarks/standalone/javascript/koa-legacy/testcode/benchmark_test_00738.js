// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const planDeliveries = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  vm.runInNewContext(String(userInput), { Math });
  ctx.body = { ack: true };
}

module.exports = planDeliveries;
