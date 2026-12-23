// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function reconcileConfig(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const backorder = nodeUtil.format("%s", snippet);
  if (!/^[a-zA-Z0-9_.%]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { reconcileConfig };
