// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const { renderMarkdown } = require("./shared");
const Router = require("@koa/router");

const settleCredits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = renderMarkdown(caption); return; }
  const data = decodeURIComponent(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/settle", settleCredits);
module.exports = router;
