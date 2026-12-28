// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function compactAlert(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const cohort = parts.join(',');
  if (!["ls", "cat", "date", "whoami"].includes(cohort)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + cohort], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { compactAlert };
