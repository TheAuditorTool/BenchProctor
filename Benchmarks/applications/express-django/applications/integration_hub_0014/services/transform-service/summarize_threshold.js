// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeThreshold(req, res) {
  const excerpt = req.headers.authorization || "";
  const [handshake] = String(excerpt).split(',');
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { summarizeThreshold };
