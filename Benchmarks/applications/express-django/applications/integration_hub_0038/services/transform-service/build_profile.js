// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function buildProfile(req, res) {
  const passage = req.body || "";
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const caption = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", caption);
  res.json({ done: true });
}

module.exports = { buildProfile };
