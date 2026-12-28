// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function duplicatePartners(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(extent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", extent);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(userInput);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = duplicatePartners;
