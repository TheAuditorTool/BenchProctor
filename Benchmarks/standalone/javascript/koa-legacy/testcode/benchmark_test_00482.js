// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const summarizeTeams = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.menu ?? "home");
  const remarkSheet = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const phrase = remarkSheet.get(String(heading));
  if (phrase === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", phrase);
  const column = [];
  for (const listing of String(userInput).split(',')) { if (listing !== '') { column.push(listing); } }
  const data = column.join(',');
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = summarizeTeams;
