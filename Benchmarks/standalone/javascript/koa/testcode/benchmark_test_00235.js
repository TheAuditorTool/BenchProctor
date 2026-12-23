// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const finalizeCredits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize", finalizeCredits);
module.exports = router;
