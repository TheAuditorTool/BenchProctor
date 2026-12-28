// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveLedger(req, res) {
  const memo = req.headers.referer || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const verdict = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(verdict)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + verdict, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archiveLedger };
