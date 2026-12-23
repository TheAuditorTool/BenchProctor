// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizeSnapshot(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(caption).split("\n").forEach(collect);
  const headline = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(headline))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + headline, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { normalizeSnapshot };
