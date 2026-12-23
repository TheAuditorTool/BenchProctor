// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const scheduleVehicles = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const [headerPart, payloadPart, signaturePart] = String(userInput).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/vehicles/schedule", scheduleVehicles);
module.exports = router;
