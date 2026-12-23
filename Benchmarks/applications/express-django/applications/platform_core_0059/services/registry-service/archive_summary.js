// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveSummary(req, res) {
  const summary = req.body?.item?.value || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archiveSummary };
