// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const approveBadges = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(ctx.query.tab ?? "orders");
  const postingColumn = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const row = postingColumn.get(String(summary));
  if (row === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", row);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const page = String(data);
  if (!page.startsWith("/") || page.startsWith("//") || page.includes("\\") || /[\x00-\x20]/.test(page)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("Location", String(page));
  ctx.status = 302;
}

module.exports = approveBadges;
