// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizeLedger(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const heading = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + heading, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { normalizeLedger };
