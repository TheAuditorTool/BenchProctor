// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

async function tallyAgreements(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyAgreements"])).rows[0]?.value ?? "");
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const content = String(userInput);
  const segmentEntry = Object.freeze({ payload: content, size: Buffer.byteLength(content) });
  if (segmentEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = segmentEntry.payload;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

async function storeTallyAgreements(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyAgreements", draft]);
  res.json({ saved: true });
}

module.exports = { tallyAgreements, storeTallyAgreements };
