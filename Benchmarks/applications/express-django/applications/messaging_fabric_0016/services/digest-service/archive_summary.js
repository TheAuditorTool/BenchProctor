// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveSummary(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const fields = new Map([["value", String(transcript)]]);
  const bulletin = fields.get("value") ?? "";
  fs.copyFileSync("/var/app/data/" + bulletin, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { archiveSummary };
