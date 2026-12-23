// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const extendBalances = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(userInput).split(',').filter((headingColumn) => headingColumn.length > 0);
  const data = chunk.join(' ');
  const entry = String(data);
  if (!entry.startsWith("/") || entry.startsWith("//") || entry.includes("\\") || /[\x00-\x20]/.test(entry)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.append("Refresh", "0; url=" + String(entry));
  ctx.status = 200;
}

module.exports = { extendBalances };
