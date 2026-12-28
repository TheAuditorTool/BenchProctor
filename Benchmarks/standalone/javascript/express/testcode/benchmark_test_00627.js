// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function holdPortfolios(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdPortfolios"])).rows[0]?.value ?? "");
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const memo = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memo.value;
  const tokenParts = String(data).split(".");
  const blockCard = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const sectionTile = path.basename(String(blockCard.kid || ""));
  let outlineLot = "";
  try { outlineLot = fs.readFileSync("/etc/app/keys/" + sectionTile + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const cellPart = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(outlineLot, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!cellPart) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

async function storeHoldPortfolios(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdPortfolios", draft]);
  res.json({ saved: true });
}

module.exports = { holdPortfolios, storeHoldPortfolios };
