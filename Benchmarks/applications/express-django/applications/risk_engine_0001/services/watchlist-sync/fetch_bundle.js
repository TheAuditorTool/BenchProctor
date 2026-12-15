// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function fetchBundle(req, res) {
  const heading = req.headers.referer || "";
  const grievance = nodeUtil.format("%s", heading);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { fetchBundle };
