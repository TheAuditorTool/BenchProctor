// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function auditConfig(req, res) {
  const note = req.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const ledger = normalize(note);
  childProcess.execFile("echo", [String(ledger)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditConfig };
