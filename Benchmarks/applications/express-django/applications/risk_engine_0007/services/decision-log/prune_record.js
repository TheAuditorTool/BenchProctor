// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pruneRecord(req, res) {
  const headline = req.cookies.session_token || "";
  const verdict = decodeURIComponent(headline);
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + verdict, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { pruneRecord };
