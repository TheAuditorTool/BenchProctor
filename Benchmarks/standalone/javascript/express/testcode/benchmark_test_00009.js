// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00009(req, res) {
  const userInput = req.body?.payload || "";
  childProcess.execSync("echo " + userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00009 };
