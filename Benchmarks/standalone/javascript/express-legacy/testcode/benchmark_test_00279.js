// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function finalizeRefunds(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(req.query.channel ?? "stable");
  const chunkField = childProcess.execFileSync("echo", [text]).toString().trim();
  res.set("X-Channel", chunkField);
  const [data] = String(userInput).split(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { finalizeRefunds };
