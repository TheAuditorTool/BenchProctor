// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const estimatePromotions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimate", estimatePromotions);
module.exports = router;
