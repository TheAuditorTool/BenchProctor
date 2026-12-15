// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const notifyTickets = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { notifyTickets };
