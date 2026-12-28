// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatProfile(req, res) {
  const heading = req.query.id || "";
  const chunks = [];
  chunks.push(String(heading));
  const handshake = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ done: true });
}

module.exports = { formatProfile };
