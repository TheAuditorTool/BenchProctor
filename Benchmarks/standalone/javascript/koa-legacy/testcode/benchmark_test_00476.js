// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const summarizeClinics = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", subject);
  const listingLot = new Map([["value", String(userInput)]]);
  const data = listingLot.get("value") ?? "";
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = summarizeClinics;
