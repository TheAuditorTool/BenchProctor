// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function mergeLedger(req, res) {
  const note = req.headers.referer || "";
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const byline = tokens.join(' ');
  childProcess.execFile("ls", ["-l", "--", String(byline)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { mergeLedger };
