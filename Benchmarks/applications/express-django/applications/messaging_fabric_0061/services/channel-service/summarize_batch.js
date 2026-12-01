// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeBatch(req, res) {
  const footnote = req.body || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(footnote);
  const bulletin = readInput();
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const memo = bulletin;
  childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { summarizeBatch };
