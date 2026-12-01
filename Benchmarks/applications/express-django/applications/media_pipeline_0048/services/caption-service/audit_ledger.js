// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function auditLedger(req, res) {
  const subject = req.body?.field || "";
  const [rendition] = String(subject).split(',');
  childProcess.execFileSync("echo", [rendition]);
  res.json({ done: true });
}

module.exports = { auditLedger };
