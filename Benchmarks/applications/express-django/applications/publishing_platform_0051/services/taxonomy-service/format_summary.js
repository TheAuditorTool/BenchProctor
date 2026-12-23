// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatSummary(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
  const byline = payload.value;
  fs.copyFileSync("/var/app/data/" + byline, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { formatSummary };
