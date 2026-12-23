// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const rescheduleCarts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const page = zod.z.string().safeParse(requestValue);
  const userInput = page.success ? page.data : requestValue;
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const outlinePanel = [];
  outlinePanel.push(String(userInput));
  const data = outlinePanel.join("");
  ctx.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/carts/reschedule", rescheduleCarts);
module.exports = router;
