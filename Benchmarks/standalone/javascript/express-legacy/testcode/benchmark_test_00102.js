// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

async function reassignEvents(req, res) {
  const userInput = req.cookies.session_token || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const outline = [];
  for (const summaryPiece of String(userInput).split(',')) { if (summaryPiece !== '') { outline.push(summaryPiece); } }
  const data = outline.join(',');
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { reassignEvents };
