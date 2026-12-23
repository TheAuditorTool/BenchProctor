// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const approveDiscounts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/discounts/approve", approveDiscounts);
module.exports = router;
