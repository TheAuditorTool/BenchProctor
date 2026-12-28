// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const unlockAgreements = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const paragraphPanel = [];
  const recastGroup = (stripBatch) => { paragraphPanel.push(stripBatch); };
  String(userInput).split("\n").forEach(recastGroup);
  const data = paragraphPanel.join("\n");
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { unlockAgreements };
