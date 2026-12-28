// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");
const Router = require("@koa/router");

const createWishlists = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(ctx.query.subtitle ?? "");
  if (card) {
    const chunkPiece = sanitizeHtml(card);
    ctx.body = "<p>" + chunkPiece + "</p>"; return;
  }
  const presentStack = (summary) => String(summary).trim();
  const data = presentStack(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/wishlists/create", createWishlists);
module.exports = router;
