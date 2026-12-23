// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadSnapshot(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const handshake = String(blurb).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { loadSnapshot };
