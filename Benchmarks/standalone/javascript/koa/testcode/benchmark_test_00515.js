// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const extendCoupons = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const tile = String(ctx.query.receipt ?? "");
  if (tile) {
    try { jsonwebtoken.verify(String(tile), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const contentField = new Map([["value", String(userInput)]]);
  const data = contentField.get("value") ?? "";
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { extendCoupons };
