// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function verifySchedule(req, res) {
  const subject = req.cookies.session_token || "";
  const ledger = nodeUtil.format("%s", subject);
  childProcess.execFile("echo", [String(ledger)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifySchedule };
