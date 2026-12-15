// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function verifySummary(req, res) {
  const footnote = process.env.SUPPORT_INPUT_0054 || "";
  const parts = [];
  for (const token of String(footnote).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(inquiry);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _schemaVal;
  childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { verifySummary };
