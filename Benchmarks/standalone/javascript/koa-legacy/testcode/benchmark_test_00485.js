// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const estimatePackages = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", caption);
  const columnCard = new Map([["value", String(userInput)]]);
  const data = columnCard.get("value") ?? "";
  const portion = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(portion))();
  ctx.body = { ack: true };
}

module.exports = estimatePackages;
