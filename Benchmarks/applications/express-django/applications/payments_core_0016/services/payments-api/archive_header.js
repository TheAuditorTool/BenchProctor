// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveHeader(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const remittance = trim(passage);
  childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { archiveHeader };
