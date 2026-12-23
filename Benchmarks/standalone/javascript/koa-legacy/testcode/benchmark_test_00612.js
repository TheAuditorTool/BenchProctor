// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const listPromotions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    const chunk = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + chunk + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { listPromotions };
