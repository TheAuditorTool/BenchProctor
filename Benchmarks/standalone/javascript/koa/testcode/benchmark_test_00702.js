// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const submitCarts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(ctx.query.tab ?? "orders");
  const sheetLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const chunk = sheetLine.get(String(cell));
  if (chunk === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", chunk);
  const data = nodeUtil.format("%s", userInput);
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { submitCarts };
