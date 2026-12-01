// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00289(req, res) {
  const userInput = req.headers["user-agent"] || "";
  childProcess.execSync("echo " + userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00289 };
