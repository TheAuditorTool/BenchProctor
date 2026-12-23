// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function prioritizeBids(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = new Map([["value", String(userInput)]]);
  const data = snapshot.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = prioritizeBids;
