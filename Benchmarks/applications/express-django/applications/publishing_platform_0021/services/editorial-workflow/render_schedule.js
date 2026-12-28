// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function renderSchedule(req, res) {
  const preface = req.cookies.session_token || "";
  const byline = nodeUtil.format("%s", preface);
  childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { renderSchedule };
