// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const trackPrices = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(userInput);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track", trackPrices);
module.exports = router;
