// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const detailDiscounts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = String(ctx.query.menu ?? "home");
  const draftLeaf = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const block = draftLeaf.get(String(column));
  if (block === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", block);
  const data = Buffer.from(userInput, "base64").toString();
  ctx.redirect(data);
}

module.exports = { detailDiscounts };
