// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function notifyTrainings(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const cellLeaf = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(cellLeaf) + "\n");
  res.json({ done: true });
}

module.exports = notifyTrainings;
