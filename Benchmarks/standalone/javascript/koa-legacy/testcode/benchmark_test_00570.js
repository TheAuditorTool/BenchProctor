// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const trackAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { trackAccounts };
