// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function lockTasks(req, res) {
  const userInput = req.headers.referer || "";
  const memo = String(userInput).split(',').filter((summaryLine) => summaryLine.length > 0);
  const data = memo.join(' ');
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { lockTasks };
