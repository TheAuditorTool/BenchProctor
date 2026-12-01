// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function publishManifest(req, res) {
  const transcript = req.headers.origin || "";
  const resolved = path.resolve("/var/app/data", transcript);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const restock = resolved;
  fs.writeFileSync(restock, "data");
  res.json({ done: true });
}

module.exports = { publishManifest };
