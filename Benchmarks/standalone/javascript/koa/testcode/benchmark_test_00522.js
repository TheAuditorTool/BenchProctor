// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const holdTerms = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", column);
  const clauseCard = new Map([["value", String(userInput)]]);
  const data = clauseCard.get("value") ?? "";
  const section = parseFloat(String(data));
  new Function("return (" + String(section) + ");")();
  ctx.body = { ack: true };
}

module.exports = { holdTerms };
