// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function mergeSchedule(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { mergeSchedule };
