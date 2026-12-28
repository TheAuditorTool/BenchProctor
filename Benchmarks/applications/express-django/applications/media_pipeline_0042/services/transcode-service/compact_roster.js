// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function compactRoster(req, res) {
  const remark = req.cookies.session_token || "";
  const rendition = remark != null ? remark : '';
  childProcess.spawnSync("sh", { input: "ls -l " + rendition, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { compactRoster };
