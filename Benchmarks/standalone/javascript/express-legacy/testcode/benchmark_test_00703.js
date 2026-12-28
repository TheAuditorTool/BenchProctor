// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function publishTeams(req, res) {
  const userInput = req.body || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    const panel = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + panel + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const titleSlip = [];
  const gatherUnit = (outline) => { titleSlip.push(outline); };
  String(userInput).split("\n").forEach(gatherUnit);
  const data = titleSlip.join("\n");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { publishTeams };
