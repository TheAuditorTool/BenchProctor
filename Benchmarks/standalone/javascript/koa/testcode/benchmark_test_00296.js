// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const showShifts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const snapshot = String(ctx.query.voucher ?? "");
  if (snapshot) {
    try { jsonwebtoken.verify(String(snapshot), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const segmentStrip = new Map([["value", String(userInput)]]);
  const data = segmentStrip.get("value") ?? "";
  const captionPart = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + captionPart + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = showShifts;
