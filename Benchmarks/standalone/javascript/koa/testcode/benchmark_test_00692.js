// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const prioritizeAddresses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  vm.runInThisContext(String(processed));
  ctx.body = { ack: true };
}

module.exports = { prioritizeAddresses };
