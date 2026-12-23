// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const publishRentals = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(extent))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", extent);
  const titleItem = new Map([["value", String(userInput)]]);
  const data = titleItem.get("value") ?? "";
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { publishRentals };
