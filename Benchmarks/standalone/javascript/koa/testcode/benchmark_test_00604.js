// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const confirmArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sortParam = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sortParam))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sortParam);
  const segment = String(userInput);
  const panelPart = Object.freeze({ payload: segment, size: Buffer.byteLength(segment) });
  if (panelPart.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelPart.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const summary = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.runInNewContext(String(summary), { Math });
  ctx.body = { ack: true };
}

module.exports = { confirmArticles };
