// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activateLeases = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const clause = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = clause.value;
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateLeases);
module.exports = router;
