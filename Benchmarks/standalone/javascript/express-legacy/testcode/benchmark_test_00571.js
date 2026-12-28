// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const jsonwebtoken = require("jsonwebtoken");

async function holdClinics(req, res) {
  const userInput = req.headers.host || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const data = nodeUtil.format("%s", userInput);
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/clinics/hold").post((req, res, next) => holdClinics(req, res).catch(next));
};
