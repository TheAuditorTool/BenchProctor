// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const rescheduleItineraries = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleItineraries"])).rows[0]?.value ?? "");
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const excerpt = String(userInput);
  const textLot = Object.freeze({ payload: excerpt, size: Buffer.byteLength(excerpt) });
  if (textLot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textLot.payload;
  const tokenParts = String(data).split(".");
  const element = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!element) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  ctx.body = { sub: claims.sub }; return;
}

const storeRescheduleItineraries = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleItineraries", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/itineraries/reschedule", rescheduleItineraries);
router.post("/itineraries/reschedule/draft", storeRescheduleItineraries);
module.exports = router;
