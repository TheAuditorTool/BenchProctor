// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateRule(req, res) {
  const remark = req.body?.item?.value || "";
  const trim = (v) => String(v).trim();
  const grievance = trim(remark);
  if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + grievance);
  res.json({ done: true });
}

module.exports = { rotateRule };
