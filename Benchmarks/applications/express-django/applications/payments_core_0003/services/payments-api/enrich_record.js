// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichRecord(req, res) {
  const notice = req.headers.referer || "";
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { enrichRecord };
