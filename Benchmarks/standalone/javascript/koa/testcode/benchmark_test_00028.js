// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");
const Router = require("@koa/router");

const trackArticles = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const content = zod.z.string().safeParse(requestValue);
  const userInput = content.success ? content.data : requestValue;
  const cardTile = String(ctx.query.zoom ?? "1");
  const column = parseFloat(String(cardTile));
  ctx.set("X-Zoom", String(column));
  const summary = [];
  for (const block of String(userInput).split(',')) { if (block !== '') { summary.push(block); } }
  const data = summary.join(',');
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/articles/track", trackArticles);
module.exports = router;
