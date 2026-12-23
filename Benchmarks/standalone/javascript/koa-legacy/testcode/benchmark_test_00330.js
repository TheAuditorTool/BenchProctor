// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const joi = require("joi");

const duplicateMemberships = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { duplicateMemberships };
