// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const prioritizeSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { prioritizeSubscriptions };
