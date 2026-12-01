// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function enrichBundle(req, res) {
  const preface = (req.files && req.files[0] && req.files[0].originalname) || "";
  const payload = { get value() { return preface; } };
  const handshake = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = handshake;
  fs.writeFileSync("/var/uploads/" + paragraph, "data");
  res.json({ done: true });
}

module.exports = { enrichBundle };
