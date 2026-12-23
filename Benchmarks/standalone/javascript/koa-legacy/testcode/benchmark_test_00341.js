// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const restoreEstimates = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimates/restore", restoreEstimates);
module.exports = router;
