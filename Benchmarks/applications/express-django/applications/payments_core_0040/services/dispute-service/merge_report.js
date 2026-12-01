// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function mergeReport(req, res) {
  const note = req.body?.field || "";
  const ledger = String(note).split(/[ \t]+/).join(" ");
  childProcess.execSync("echo " + ledger);
  res.json({ done: true });
}

module.exports = { mergeReport };
