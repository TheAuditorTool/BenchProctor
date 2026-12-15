// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function compactSummary(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const bulletin = nodeUtil.format("%s", caption);
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const summary = bulletin;
  childProcess.execSync("echo " + summary);
  res.json({ done: true });
}

module.exports = { compactSummary };
