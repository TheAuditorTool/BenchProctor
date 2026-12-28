// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const reopenCarts = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    const inviteTokenKid = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + inviteTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  try { jsonwebtoken.verify(String(userInput), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(userInput));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { reopenCarts };
