// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectThreshold(req, res) {
  const blurb = req.body?.item?.value || "";
  const parts = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { collectThreshold };
