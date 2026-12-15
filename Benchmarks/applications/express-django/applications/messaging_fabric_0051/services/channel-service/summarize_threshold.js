// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeThreshold(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const bulletin = normalize(caption);
  childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { summarizeThreshold };
