// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const publishDevices = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", excerpt);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { publishDevices };
