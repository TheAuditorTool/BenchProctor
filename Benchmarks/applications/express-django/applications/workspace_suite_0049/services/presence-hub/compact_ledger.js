// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function compactLedger(req, res) {
  const synopsis = req.query.id || "";
  const transcript = String(synopsis).replace(/\u0000/g, "");
  childProcess.exec("echo " + transcript, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { compactLedger };
