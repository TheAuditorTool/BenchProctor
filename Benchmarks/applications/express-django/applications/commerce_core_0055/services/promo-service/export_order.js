// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function exportOrder(req, res) {
  const transcript = req.body || "";
  const trim = (v) => String(v).trim();
  const backorder = trim(transcript);
  childProcess.execSync("echo " + backorder);
  res.json({ done: true });
}

module.exports = { exportOrder };
