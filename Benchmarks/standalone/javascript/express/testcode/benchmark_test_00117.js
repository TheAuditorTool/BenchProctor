// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function transferLessons(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  childProcess.spawnSync("sh", { input: "ls -l " + processed, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { transferLessons };
