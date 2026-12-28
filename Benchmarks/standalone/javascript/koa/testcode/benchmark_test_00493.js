// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const listRefunds = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sortParam = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sortParam))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sortParam);
  const noticeColumn = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(noticeColumn))();
  ctx.body = { ack: true };
}

module.exports = { listRefunds };
