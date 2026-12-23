// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const priceDeliveries = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const section = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { section.push(token); } }
  const data = section.join(',');
  const lodash = require("lodash");
  const textBlock = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...textBlock]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/price", priceDeliveries);
module.exports = router;
