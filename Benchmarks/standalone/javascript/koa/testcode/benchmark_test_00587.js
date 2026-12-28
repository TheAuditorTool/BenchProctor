// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activateKits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const sessionParam = String(ctx.query.session ?? "");
  if (sessionParam) {
    ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/kits/activate", activateKits);
module.exports = router;
