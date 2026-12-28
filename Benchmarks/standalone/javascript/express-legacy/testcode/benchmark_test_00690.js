// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pauseListings(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { pauseListings };
