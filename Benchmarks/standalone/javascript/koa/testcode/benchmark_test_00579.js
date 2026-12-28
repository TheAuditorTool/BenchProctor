// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rankTransfers = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const noticeColumn = memo.get(String(userInput));
  if (noticeColumn === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(noticeColumn));
  ctx.status = 302;
}

module.exports = { rankTransfers };
