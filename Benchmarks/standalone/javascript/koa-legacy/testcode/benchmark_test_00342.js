// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rankReviews = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const remarkStrip = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(remarkStrip))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", remarkStrip);
  const element = String(userInput);
  let data;
  switch (element.startsWith('{') ? 'json' : 'text') {
    case 'json': data = element.normalize('NFC'); break;
    default: data = element; break;
  }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reviews/rank", rankReviews);
module.exports = router;
