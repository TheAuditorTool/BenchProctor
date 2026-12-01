// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function fetchPartner(req, res) {
  const subtitle = (req.files && req.files[0] && req.files[0].originalname) || "";
  const handshake = String(subtitle).slice(0, 200);
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const memo = resolved;
  fs.unlinkSync(memo);
  res.json({ done: true });
}

module.exports = { fetchPartner };
