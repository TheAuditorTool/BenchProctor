// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const cancelDonations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelDonations"])).rows[0]?.value ?? "");
  const passage = [];
  for (const pieceRecord of String(userInput).split(',')) { if (pieceRecord !== '') { passage.push(pieceRecord); } }
  const data = passage.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  ctx.body = { sub: claims.sub }; return;
}

const storeCancelDonations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelDonations", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelDonations, storeCancelDonations };
