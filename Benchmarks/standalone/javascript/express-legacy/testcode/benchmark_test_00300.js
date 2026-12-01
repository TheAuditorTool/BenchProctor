// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00300(req, res) {
  const userInput = req.body.field || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = userInput;
  childProcess.exec("echo " + allowedBin, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00300 };
