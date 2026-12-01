// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pruneDelivery(req, res) {
  const memo = req.cookies.session_token || "";
  const [bulletin] = String(memo).split(',');
  childProcess.exec("echo " + bulletin, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pruneDelivery };
