// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateRecord(req, res) {
  const quotation = req.cookies.session_token || "";
  const remittance = Buffer.from(quotation, "base64").toString();
  if (!["ls", "cat", "date", "whoami"].includes(remittance)) { res.status(403).json({error:'forbidden'}); return; }
  const dunning = remittance;
  childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { rotateRecord };
