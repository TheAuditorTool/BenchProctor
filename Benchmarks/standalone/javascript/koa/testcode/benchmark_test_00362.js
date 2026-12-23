// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reserveContacts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const ratioParam = String(ctx.query.ratio ?? "0.5");
  const ratioParsedNum = parseFloat(String(ratioParam));
  ctx.set("X-Ratio", String(ratioParsedNum));
  const data = [String(userInput), ""].filter((extent) => extent.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { reserveContacts };
