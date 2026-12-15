// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function publishProfile(req, res) {
  const blurb = (req.body.item && req.body.item.value) || "";
  const tokens = String(blurb).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  childProcess.spawnSync("sh", { input: "ls -l " + persona, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { publishProfile };
