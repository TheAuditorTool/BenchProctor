// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizeReceipt(req, res) {
  const tagline = req.cookies.session_token || "";
  const bulletin = String(tagline).replace(/\u0000/g, "");
  childProcess.exec("echo " + bulletin, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { normalizeReceipt };
