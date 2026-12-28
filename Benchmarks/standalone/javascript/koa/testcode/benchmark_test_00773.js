// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const Router = require("@koa/router");

const splitReviews = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(outline)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", outline);
  const portionCard = String(userInput).split(',').filter((text) => text.length > 0);
  const data = portionCard.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

const router = new Router();
router.post("/reviews/split", splitReviews);
module.exports = router;
