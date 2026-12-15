// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const reopenItineraries = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = `${userInput}`;
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/reopen", reopenItineraries);
module.exports = router;
