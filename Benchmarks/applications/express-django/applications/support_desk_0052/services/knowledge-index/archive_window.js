// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveWindow(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const inquiry = String(blurb).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { archiveWindow };
