// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadHeader(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const inquiry = passage != null ? passage : '';
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { loadHeader };
