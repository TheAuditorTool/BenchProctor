// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pruneManifest(req, res) {
  const passage = req.body.multipart_field || "";
  const persona = String(passage).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", persona);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = resolved;
  fs.writeFileSync(handshake, "data");
  res.json({ done: true });
}

module.exports = { pruneManifest };
