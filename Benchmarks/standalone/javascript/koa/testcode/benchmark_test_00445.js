// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const priceDrivers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.scale ?? "1.5");
  const columnLeaf = parseFloat(String(excerpt));
  ctx.set("X-Scale", String(columnLeaf));
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { priceDrivers };
