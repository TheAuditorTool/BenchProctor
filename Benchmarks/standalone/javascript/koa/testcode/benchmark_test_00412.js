// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const pausePickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", section);
  const data = [String(userInput), ""].filter((postingStack) => postingStack.length > 0)[0] ?? "";
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = pausePickups;
