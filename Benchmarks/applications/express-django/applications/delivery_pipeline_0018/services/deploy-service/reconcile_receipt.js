// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reconcileReceipt(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const tagline = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + tagline, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { reconcileReceipt };
