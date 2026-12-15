// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");
const Router = require("@koa/router");

const settleTerms = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = renderMarkdown(caption); return; }
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/settle", settleTerms);
module.exports = router;
