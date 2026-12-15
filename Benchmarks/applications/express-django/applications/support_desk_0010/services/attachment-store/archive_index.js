// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveIndex(req, res) {
  const snippet = req.cookies.session_token || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(snippet);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + inquiry], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { archiveIndex };
