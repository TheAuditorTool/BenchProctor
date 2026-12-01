// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizeCheckpoint(req, res) {
  const subtitle = process.env.PLATFORM_INPUT_0063 || "";
  const _raw = subtitle;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(persona)) { res.status(403).json({error:'forbidden'}); return; }
  const handshake = persona;
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { normalizeCheckpoint };
