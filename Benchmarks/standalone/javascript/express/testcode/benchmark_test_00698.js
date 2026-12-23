// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function resumeContacts(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(req.query.company ?? "none");
  const columnPiece = /^[=+\-@\t\r]/.test(String(item)) ? "'" + String(item) : String(item);
  const text = '"' + columnPiece.replace(/"/g, '""') + '"';
  const tile = [text, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", tile + "\n");
  const data = String(userInput).replace(/\u0000/g, "");
  const record = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: stripSlip, value: sample } = record.validate(data);
  if (stripSlip) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(sample);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = resumeContacts;
