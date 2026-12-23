// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const prioritizeUnits = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeUnits);
module.exports = router;
