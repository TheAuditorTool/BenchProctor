// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const cancelGrants = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelGrants"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const entryStack = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((memoPiece) => Boolean(memoPiece));
  if (entryStack.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const tileExtent = entryStack.some((memoPiece) => { const expected = crypto.createHmac("sha256", String(memoPiece)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!tileExtent) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const storeCancelGrants = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelGrants", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelGrants, storeCancelGrants };
