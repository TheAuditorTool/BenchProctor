// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const showBids = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(ctx.query.subtitle ?? "");
  if (snapshot) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: snapshot }); return;
  }
  const data = decodeURIComponent(userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/show", showBids);
module.exports = router;
