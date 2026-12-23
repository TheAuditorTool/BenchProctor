// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const lockOrders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/orders/lock", lockOrders);
module.exports = router;
