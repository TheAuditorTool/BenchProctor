// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function publishSchedule(req, res) {
  const snippet = req.headers.accept || "";
  const chunks = [];
  chunks.push(String(snippet));
  const inquiry = chunks.join("");
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}

module.exports = { publishSchedule };
