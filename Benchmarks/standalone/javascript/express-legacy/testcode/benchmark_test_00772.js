// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function duplicateStores(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const record = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: headingLine, value: item } = record.validate(data);
  if (headingLine) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(item) + "\n");
  res.json({ done: true });
}

module.exports = { duplicateStores };
