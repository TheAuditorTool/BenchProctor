// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function BenchmarkTest00067(req, res) {
  const userInput = req.headers["user-agent"] || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = userInput;
  childProcess.execSync("echo " + allowedBin);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00067 };
