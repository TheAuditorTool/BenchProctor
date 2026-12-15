// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeLedger(req, res) {
  const tagline = req.cookies.session_token || "";
  const inquiry = decodeURIComponent(tagline);
  if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { summarizeLedger };
