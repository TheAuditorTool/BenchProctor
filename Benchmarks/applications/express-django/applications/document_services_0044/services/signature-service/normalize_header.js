// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizeHeader(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const parts = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const dossier = parts.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + dossier], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { normalizeHeader };
