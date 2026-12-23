// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveAssets(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(req.query.company ?? "none");
  const segmentCard = /^[=+\-@\t\r]/.test(String(text)) ? "'" + String(text) : String(text);
  const record = '"' + segmentCard.replace(/"/g, '""') + '"';
  const sample = [record, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", sample + "\n");
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { archiveAssets };
