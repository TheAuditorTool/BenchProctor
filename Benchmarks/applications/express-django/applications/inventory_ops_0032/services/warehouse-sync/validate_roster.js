// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function validateRoster(req, res) {
  const preface = req.params.id || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(backorder)) { res.status(403).json({error:'forbidden'}); return; }
  const restock = backorder;
  childProcess.execSync("echo " + restock);
  res.json({ done: true });
}

module.exports = { validateRoster };
