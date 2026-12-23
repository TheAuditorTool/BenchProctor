// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function auditReceipt(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  if (!["ls", "cat", "date", "whoami"].includes(snippet)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + snippet, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { auditReceipt };
