// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rankPayments(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { rankPayments };
