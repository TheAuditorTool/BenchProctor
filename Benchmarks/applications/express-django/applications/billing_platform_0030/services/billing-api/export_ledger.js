// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function exportLedger(req, res) {
  const snippet = req.body || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { parts.push(token); }
  const arrears = parts.join(',');
  if (!["ls", "cat", "date", "whoami"].includes(arrears)) { res.status(403).json({error:'forbidden'}); return; }
  const remittance = arrears;
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { exportLedger };
