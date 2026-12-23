// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rescheduleCarts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  Object.assign(ctx.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/carts/reschedule", rescheduleCarts);
module.exports = router;
