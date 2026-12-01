// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichSchedule(req, res) {
  const subtitle = req.body.payload || "";
  const bulletin = String(subtitle).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const transcript = bulletin;
  childProcess.exec("echo " + transcript, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { enrichSchedule };
