// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function closePickups(req, res) {
  const userInput = req.body || "";
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    const record = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + record + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const data = `${userInput}`;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/pickups/close").post(closePickups);
};
