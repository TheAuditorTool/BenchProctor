// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const tallyProposals = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const tokenParts = String(data).split(".");
  const signedOk = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!signedOk) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { tallyProposals };
