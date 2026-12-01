// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatProfile(req, res) {
  const excerpt = req.body?.field || "";
  const handshake = String(excerpt).replace(/\u0000/g, "");
  childProcess.execFile("echo", [String(handshake)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatProfile };
