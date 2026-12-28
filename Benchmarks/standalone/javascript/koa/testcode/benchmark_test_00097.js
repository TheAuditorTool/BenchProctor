// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const approveLeases = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const detailStrip = String(ctx.query.receipt ?? "");
  if (detailStrip) {
    try { jsonwebtoken.verify(String(detailStrip), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const memoLine = new Map([["value", String(userInput)]]);
  const data = memoLine.get("value") ?? "";
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { approveLeases };
