// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function closeVenues(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = listing;
  const memoItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(memoItem) + "\n");
  res.json({ done: true });
}

module.exports = { closeVenues };
