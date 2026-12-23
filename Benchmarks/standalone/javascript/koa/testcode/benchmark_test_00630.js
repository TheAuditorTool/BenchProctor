// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const activateSeasons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const portion = zod.z.string().safeParse(requestValue);
  const userInput = portion.success ? portion.data : requestValue;
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.cookies.set("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateSeasons);
module.exports = router;
