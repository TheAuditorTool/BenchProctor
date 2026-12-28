// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const holdLocations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const sentence = zod.z.string().safeParse(requestValue);
  const userInput = sentence.success ? sentence.data : requestValue;
  const sidParam = String(ctx.query.sid ?? "");
  if (sidParam) {
    ctx.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = `${userInput}`;
  ctx.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/locations/hold", holdLocations);
module.exports = router;
