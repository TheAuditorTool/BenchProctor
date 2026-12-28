// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function verifyRoster(req, res) {
  const transcript = (req.body.item && req.body.item.value) || "";
  const byline = nodeUtil.format("%s", transcript);
  childProcess.execFile("echo", [String(byline)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyRoster };
