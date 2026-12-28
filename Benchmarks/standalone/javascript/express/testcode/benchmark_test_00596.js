// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

async function settleVehicles(req, res) {
  const userInput = req.cookies.session_token || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const summary = String(userInput);
  const postingLeaf = Object.freeze({ payload: summary, size: Buffer.byteLength(summary) });
  if (postingLeaf.size > 1048576) { throw new RangeError("payload too large"); }
  const data = postingLeaf.payload;
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { settleVehicles };
