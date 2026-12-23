// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function publishPayouts(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const field = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: fieldPanel, value: excerpt } = field.validate(data);
  if (fieldPanel) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(excerpt);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { publishPayouts };
