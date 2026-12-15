// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function scheduleLeases(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = resolved;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { scheduleLeases };
