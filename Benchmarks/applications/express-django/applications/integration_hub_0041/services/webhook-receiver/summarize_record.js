// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function summarizeRecord(req, res) {
  const synopsis = req.headers.referer || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { summarizeRecord };
