// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeManifest(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const [notice] = String(summary).split(',');
  childProcess.execFile("ls", ["-l", "--", String(notice)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { summarizeManifest };
