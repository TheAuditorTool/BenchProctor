// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateRecord(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const byline = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(byline)) { res.status(403).json({error:'forbidden'}); return; }
  const addendum = byline;
  childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { rotateRecord };
