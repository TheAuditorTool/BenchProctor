// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function submitTours(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = [];
  for (const outlineSlip of String(userInput).split(',')) { if (outlineSlip !== '') { item.push(outlineSlip); } }
  const data = item.join(',');
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { submitTours };
