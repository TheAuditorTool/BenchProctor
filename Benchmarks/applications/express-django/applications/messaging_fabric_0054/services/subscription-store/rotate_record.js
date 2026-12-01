// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateRecord(req, res) {
  const subtitle = req.headers["x-custom-header"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const bulletin = normalize(subtitle);
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { rotateRecord };
