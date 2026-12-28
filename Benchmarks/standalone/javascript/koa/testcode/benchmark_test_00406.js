// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const priceLessons = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const sessionParam = String(ctx.query.session ?? "");
  if (sessionParam) {
    ctx.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.cookies.set("sid", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceLessons);
module.exports = router;
