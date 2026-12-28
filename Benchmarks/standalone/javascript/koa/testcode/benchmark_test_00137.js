// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const reviewDeliveries = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = [String(userInput), ""].filter((snapshot) => snapshot.length > 0)[0] ?? "";
  const textColumn = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + textColumn + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { reviewDeliveries };
