// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatBatch(req, res) {
  const remark = req.params.id || "";
  const parts = [];
  for (const token of String(remark).split(',')) { parts.push(token); }
  const remittance = parts.join(',');
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { formatBatch };
