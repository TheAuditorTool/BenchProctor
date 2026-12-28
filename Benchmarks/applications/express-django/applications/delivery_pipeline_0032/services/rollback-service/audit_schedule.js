// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function auditSchedule(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const summary = nodeUtil.format("%s", note);
  if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + summary, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { auditSchedule };
