// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function buildWindow(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const footnote = String(note).split(",").map((part) => part.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + footnote, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { buildWindow };
