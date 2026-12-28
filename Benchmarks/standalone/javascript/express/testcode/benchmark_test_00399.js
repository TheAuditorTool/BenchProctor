// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function createContracts(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = { createContracts };
