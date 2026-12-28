// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const transferPurchases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const clauseRow = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const contentColumn = clauseRow.get(String(data));
  if (contentColumn === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(contentColumn) }).end();
}

module.exports = transferPurchases;
