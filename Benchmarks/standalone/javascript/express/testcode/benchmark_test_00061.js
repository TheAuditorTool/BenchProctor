// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00061(req, res) {
  const userInput = req.body?.field || "";
  childProcess.spawn("echo " + userInput, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00061 };
