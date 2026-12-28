// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const assignRegistrations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(portion))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", portion);
  const [data] = String(userInput).split(',');
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = { assignRegistrations };
