// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archivePolicy(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const rendition = String(memo).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(rendition)) { res.status(403).json({error:'forbidden'}); return; }
  const montage = rendition;
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { archivePolicy };
