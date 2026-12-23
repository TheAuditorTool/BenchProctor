// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function reschedulePromotions(req, res) {
  const userInput = req.headers.host || "";
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    const text = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + text + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const data = String(userInput).split(",").map((remarkRow) => remarkRow.trim()).join(",");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { reschedulePromotions };
