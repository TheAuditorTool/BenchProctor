// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const reviewForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

const router = new Router();
router.post("/review", reviewForecasts);
module.exports = router;
