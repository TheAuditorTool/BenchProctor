// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function exportReport(req, res) {
  const subtitle = req.headers.authorization || "";
  const bulletin = String(subtitle).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", bulletin);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const transcript = resolved;
  fs.writeFileSync(transcript, "data");
  res.json({ done: true });
}

module.exports = { exportReport };
