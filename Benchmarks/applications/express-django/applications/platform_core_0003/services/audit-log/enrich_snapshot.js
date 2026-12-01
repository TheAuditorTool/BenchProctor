// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichSnapshot(req, res) {
  const excerpt = req.body || "";
  const trim = (v) => String(v).trim();
  const persona = trim(excerpt);
  if (!["ls", "cat", "date", "whoami"].includes(persona)) { res.status(403).json({error:'forbidden'}); return; }
  const handshake = persona;
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { enrichSnapshot };
