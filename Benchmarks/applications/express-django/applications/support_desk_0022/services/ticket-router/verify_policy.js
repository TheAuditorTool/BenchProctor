// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function verifyPolicy(req, res) {
  const snippet = req.body.field || "";
  const grievance = nodeUtil.format("%s", snippet);
  childProcess.execFile("echo", [String(grievance)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyPolicy };
