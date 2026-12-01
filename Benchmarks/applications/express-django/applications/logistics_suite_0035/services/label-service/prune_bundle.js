// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pruneBundle(req, res) {
  const phrase = req.headers.origin || "";
  const parcel = String(phrase).split(/[ \t]+/).join(" ");
  const resolved = path.resolve("/var/app/data", parcel);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = resolved;
  const fileContent = fs.readFileSync(consignment, "utf8");
  res.send(fileContent);
}

module.exports = { pruneBundle };
