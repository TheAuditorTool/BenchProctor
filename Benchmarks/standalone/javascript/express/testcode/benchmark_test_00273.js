// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function assignTerms(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cellRecord = [];
  for (const phraseGroup of String(userInput).split(',')) { if (phraseGroup !== '') { cellRecord.push(phraseGroup); } }
  const data = cellRecord.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/terms/assign").post(assignTerms);
};
