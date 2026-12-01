// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function mergeBundle(req, res) {
  const blurb = req.body.field || "";
  const [inquiry] = String(blurb).split(',');
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}

module.exports = { mergeBundle };
