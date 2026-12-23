// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const assignMemberships = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(ctx.query.tab ?? "orders");
  const paragraphLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const caption = paragraphLine.get(String(record));
  if (caption === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", caption);
  const data = nodeUtil.format("%s", userInput);
  const text = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const entry = text.get(String(data));
  if (entry === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.append("Refresh", "0; url=" + String(entry));
  ctx.status = 200;
}

module.exports = { assignMemberships };
