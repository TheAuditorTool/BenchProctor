// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectLedger(req, res) {
  const citation = req.query.id || "";
  const montage = citation != null ? citation : '';
  childProcess.exec("echo " + montage, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { collectLedger };
