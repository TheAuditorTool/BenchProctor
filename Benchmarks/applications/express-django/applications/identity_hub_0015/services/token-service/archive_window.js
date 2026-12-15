// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveWindow(req, res) {
  const citation = req.headers.referer || "";
  const _raw = citation;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archiveWindow };
