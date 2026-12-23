// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateRoster(req, res) {
  const passage = process.env.RISK_INPUT_0010 || "";
  const verdict = String(passage).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + verdict, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { rotateRoster };
