// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const lockTenants = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", listing);
  const memoColumn = [];
  memoColumn.push(String(userInput));
  const data = memoColumn.join("");
  const chunk = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(chunk));
  ctx.body = { ack: true };
}

module.exports = { lockTenants };
