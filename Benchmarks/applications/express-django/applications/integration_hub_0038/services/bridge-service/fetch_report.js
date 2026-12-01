// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function fetchReport(req, res) {
  const passage = req.cookies.session_token || "";
  const handshake = decodeURIComponent(passage);
  childProcess.execFileSync("echo", [handshake]);
  res.json({ done: true });
}

module.exports = { fetchReport };
