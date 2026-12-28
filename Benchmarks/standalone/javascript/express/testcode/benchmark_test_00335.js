// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pricePatients(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(req.query.expanded ?? "true");
  const chunkColumn = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", chunkColumn);
  const data = `${userInput}`;
  const noteItem = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(noteItem) + "\n");
  res.json({ done: true });
}

module.exports = pricePatients;
