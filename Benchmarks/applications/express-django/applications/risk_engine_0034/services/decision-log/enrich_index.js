// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function enrichIndex(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const verdict = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + verdict, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { enrichIndex };
