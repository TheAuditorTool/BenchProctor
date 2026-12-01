// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function compactTenant(req, res) {
  const note = req.body?.payload || "";
  const pending = String(note).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const persona = resolved;
  fs.unlinkSync(persona);
  res.json({ done: true });
}

module.exports = { compactTenant };
