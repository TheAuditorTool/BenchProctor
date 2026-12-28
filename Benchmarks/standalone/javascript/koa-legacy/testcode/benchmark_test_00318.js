// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const publishCredits = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const quote = userInput;
  const data = (quote && quote.length > 0) ? quote : 'default';
  const rowPiece = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: item, value: textItem } = rowPiece.validate(data);
  if (item) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(textItem));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishCredits);
module.exports = router;
