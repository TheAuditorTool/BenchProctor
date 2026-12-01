// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function buildWindow(req, res) {
  const summary = req.query.id || "";
  if (!["ls", "cat", "date", "whoami"].includes(summary)) { res.status(403).json({error:'forbidden'}); return; }
  const inquiry = summary;
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { buildWindow };
