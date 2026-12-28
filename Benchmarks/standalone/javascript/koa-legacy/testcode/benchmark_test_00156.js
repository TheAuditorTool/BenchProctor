// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const splitAgreements = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const phrase = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sectionCard = phrase.get(String(data));
  if (sectionCard === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(sectionCard) }).end();
}

const router = new Router();
router.post("/split", splitAgreements);
module.exports = router;
