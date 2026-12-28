// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function priceSegments(req, res) {
  const userInput = req.body || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    const sectionExtent = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + sectionExtent + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const itemRecord = [];
  const reshapeSheet = (summaryCard) => { itemRecord.push(summaryCard); };
  String(userInput).split("\n").forEach(reshapeSheet);
  const data = itemRecord.join("\n");
  const tokenParts = String(data).split(".");
  const captionTile = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!captionTile) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/segments/price").post((req, res, next) => priceSegments(req, res).catch(next));
};
