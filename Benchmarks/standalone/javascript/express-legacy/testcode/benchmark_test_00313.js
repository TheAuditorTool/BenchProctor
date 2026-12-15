// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function transferLeads(req, res) {
  const userInput = req.headers.accept || "";
  const data = `${userInput}`;
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ done: true });
}

module.exports = { transferLeads };
