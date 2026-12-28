// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

async function pinPortfolios(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.voucher ?? "");
  if (row) {
    const outlineSlip = path.basename(String(jsonwebtoken.decode(String(row), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(row), fs.readFileSync("/etc/app/keys/" + outlineSlip + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const itemTile = [];
  const unfoldColumn = (paragraphPart) => { itemTile.push(paragraphPart); };
  String(userInput).split("\n").forEach(unfoldColumn);
  const data = itemTile.join("\n");
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = pinPortfolios;
