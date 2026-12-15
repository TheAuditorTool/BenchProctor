// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function summarizePrograms(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", (req, res, next) => summarizePrograms(req, res).catch(next));
module.exports = router;
