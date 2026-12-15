// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateCoupons = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  ctx.body = "<div>" + data + "</div>";
}

const router = new Router();
router.post("/update", updateCoupons);
module.exports = router;
