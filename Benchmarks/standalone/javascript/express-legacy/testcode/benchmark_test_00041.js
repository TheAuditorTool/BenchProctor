// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00041(req, res) {
  const userInput = req.body.field || "";
  childProcess.exec("echo " + userInput, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00041 };
