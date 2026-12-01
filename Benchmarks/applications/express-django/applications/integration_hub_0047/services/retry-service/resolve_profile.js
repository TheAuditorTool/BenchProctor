// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function resolveProfile(req, res) {
  const subtitle = req.body || "";
  childProcess.spawn("echo " + subtitle, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { resolveProfile };
