// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const suspendBadges = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(ctx.query.expanded ?? "true");
  const cardColumn = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", cardColumn);
  const listing = [];
  const regroupEntry = (page) => { listing.push(page); };
  String(userInput).split("\n").forEach(regroupEntry);
  const data = listing.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { suspendBadges };
