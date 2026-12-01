// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function validatePartner(req, res) {
  const subtitle = req.query.id || "";
  const trim = (v) => String(v).trim();
  const handshake = trim(subtitle);
  childProcess.execFile("echo", [String(handshake)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validatePartner };
