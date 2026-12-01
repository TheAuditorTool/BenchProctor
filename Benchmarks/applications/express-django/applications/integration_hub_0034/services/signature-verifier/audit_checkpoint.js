// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function auditCheckpoint(req, res) {
  const heading = req.body?.payload || "";
  const handshake = nodeUtil.format("%s", heading);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  fs.unlinkSync("/var/app/data/" + caption);
  res.json({ done: true });
}

module.exports = { auditCheckpoint };
