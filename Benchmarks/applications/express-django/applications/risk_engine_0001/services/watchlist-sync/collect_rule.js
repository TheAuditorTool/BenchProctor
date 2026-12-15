// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectRule(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const grievance = String(heading).split(/[ \t]+/).join(" ");
  childProcess.execFile("ls", ["-l", "--", String(grievance)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { collectRule };
