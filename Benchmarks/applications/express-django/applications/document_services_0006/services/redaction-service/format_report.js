// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatReport(req, res) {
  const memo = req.body || "";
  const addendum = Buffer.from(memo, "base64").toString();
  if (!["ls", "cat", "date", "whoami"].includes(addendum)) { res.status(403).json({error:'forbidden'}); return; }
  const dossier = addendum;
  childProcess.execSync("echo " + dossier);
  res.json({ done: true });
}

module.exports = { formatReport };
