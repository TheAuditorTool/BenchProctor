// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function publishProfile(req, res) {
  const citation = req.body.payload || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(citation);
  const remittance = readInput();
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { publishProfile };
