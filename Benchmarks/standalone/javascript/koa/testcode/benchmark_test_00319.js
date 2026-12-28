// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const pricePeriods = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const sheet = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const pieceStack = sheet.get(String(data));
  if (pieceStack === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.append("Refresh", "0; url=" + String(pieceStack));
  ctx.status = 200;
}

const router = new Router();
router.post("/price", pricePeriods);
module.exports = router;
