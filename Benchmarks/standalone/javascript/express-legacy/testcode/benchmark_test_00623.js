// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function reserveVisits(req, res) {
  const userInput = req.headers.host || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    const text = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + text + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = String(userInput).split(",").map((subjectUnit) => subjectUnit.trim()).join(",");
  const tokenParts = String(data).split(".");
  const tile = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const record = path.basename(String(tile.kid || ""));
  let notice = "";
  try { notice = fs.readFileSync("/etc/app/keys/" + record + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const quoteRecord = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(notice, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!quoteRecord) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = reserveVisits;
