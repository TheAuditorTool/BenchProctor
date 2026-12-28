// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function publishReceipt(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  childProcess.execSync("echo " + remittance);
  res.json({ done: true });
}

module.exports = { publishReceipt };
