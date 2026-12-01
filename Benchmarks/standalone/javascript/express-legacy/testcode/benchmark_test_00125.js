// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00125(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = userInput != null ? userInput : '';
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00125 };
