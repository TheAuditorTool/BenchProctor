// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadLedger(req, res) {
  const snippet = req.headers.referer || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const parcel = normalize(snippet);
  childProcess.execSync("echo " + parcel);
  res.json({ done: true });
}

module.exports = { loadLedger };
