// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

async function pauseRatings(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    const receiptTokenKid = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + receiptTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const record = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = record.value;
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { pauseRatings };
