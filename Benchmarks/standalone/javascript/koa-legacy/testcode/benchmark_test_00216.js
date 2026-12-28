// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const priceAllocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = String(ctx.query.menu ?? "home");
  const extentGroup = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const heading = extentGroup.get(String(block));
  if (heading === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", heading);
  const data = Buffer.from(userInput, "base64").toString();
  const phrase = String(data);
  if (!phrase.startsWith("/") || phrase.startsWith("//") || phrase.includes("\\") || /[\x00-\x20]/.test(phrase)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(phrase);
}

const router = new Router();
router.post("/allocations/price", priceAllocations);
module.exports = router;
