// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pauseMemberships = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Host-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = [String(userInput), ""].filter((page) => page.length > 0)[0] ?? "";
  ctx.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/memberships/pause", pauseMemberships);
module.exports = router;
