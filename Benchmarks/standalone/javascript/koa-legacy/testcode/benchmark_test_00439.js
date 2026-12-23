// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { renderMarkdown } = require("./shared");
const Router = require("@koa/router");

const estimateBids = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subtitleParam = String(ctx.query.subtitle ?? "");
  if (subtitleParam) {
    const sentence = renderMarkdown(subtitleParam);
    ctx.body = "<p>" + sentence + "</p>"; return;
  }
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/bids/estimate", estimateBids);
module.exports = router;
