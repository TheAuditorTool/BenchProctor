// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockTrainings = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(ctx.query.tab ?? "orders");
  const sectionCard = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const card = sectionCard.get(String(summary));
  if (card === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", card);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { lockTrainings };
