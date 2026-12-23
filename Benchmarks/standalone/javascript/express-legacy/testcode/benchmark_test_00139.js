// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function submitJobs(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  if (!/^[a-zA-Z0-9_.%]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + userInput);
  res.json({ done: true });
}

module.exports = { submitJobs };
