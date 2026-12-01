// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function loadShipment(req, res) {
  const preface = req.body || "";
  const pending = String(preface).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const parcel = collected.join(',');
  const resolved = path.resolve("/var/app/data", parcel);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = resolved;
  const fileContent = fs.readFileSync(consignment, "utf8");
  res.send(fileContent);
}

module.exports = { loadShipment };
