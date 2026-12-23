// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const tallyBadges = async (ctx) => {
  const userInput = ctx.request.body || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    const extent = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + extent + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const tokenParts = String(data).split(".");
  const clauseRecord = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const content = path.basename(String(clauseRecord.kid || ""));
  let passage = "";
  try { passage = fs.readFileSync("/etc/app/keys/" + content + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const strip = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(passage, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!strip) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { tallyBadges };
