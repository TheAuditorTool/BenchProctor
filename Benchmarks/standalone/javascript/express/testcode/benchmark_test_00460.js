// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function reviewInspections(req, res) {
  const userInput = req.headers.host || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const tokenKid = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + tokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { reviewInspections };
