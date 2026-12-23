// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectSchedule(req, res) {
  const passage = req.headers.referer || "";
  const trim = (v) => String(v).trim();
  const persona = trim(passage);
  if (!["ls", "cat", "date", "whoami"].includes(persona)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { collectSchedule };
