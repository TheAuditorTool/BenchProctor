// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function scheduleReturns(req, res) {
  const userInput = req.headers.referer || "";
  const column = String(userInput).split(',').filter((noticeCard) => noticeCard.length > 0);
  const data = column.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { scheduleReturns };
