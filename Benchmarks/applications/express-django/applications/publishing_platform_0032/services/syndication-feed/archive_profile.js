// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveProfile(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const byline = normalize(subject);
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const addendum = byline;
  fs.copyFileSync("/var/app/data/" + addendum, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { archiveProfile };
