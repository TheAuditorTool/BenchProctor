// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatProfile(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const persona = /^([\s\S]*)$/.exec(String(notice))[1];
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const subject = persona;
  fs.copyFileSync("/var/app/data/" + subject, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { formatProfile };
