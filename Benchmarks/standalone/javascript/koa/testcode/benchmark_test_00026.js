// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const jsonwebtoken = require("jsonwebtoken");

const archivePeriods = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const data = nodeUtil.format("%s", userInput);
  const tokenParts = String(data).split(".");
  const outline = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const postingRow = path.basename(String(outline.kid || ""));
  let excerpt = "";
  try { excerpt = fs.readFileSync("/etc/app/keys/" + postingRow + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const fragment = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(excerpt, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!fragment) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { archivePeriods };
