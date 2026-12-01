// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function exportSummary(req, res) {
  const headline = req.params.id || "";
  if (!/^(asc|desc|name|created)$/.test(String(headline))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = headline;
  childProcess.execSync("echo " + grievance);
  res.json({ done: true });
}

module.exports = { exportSummary };
