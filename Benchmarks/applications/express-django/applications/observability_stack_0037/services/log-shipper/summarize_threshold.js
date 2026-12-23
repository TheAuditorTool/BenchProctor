// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function summarizeThreshold(req, res) {
  const snippet = req.body || "";
  const _raw = snippet;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(gauge)) { res.status(403).json({error:"forbidden"}); return; }
  const cohort = "/var/app/data/" + gauge;
  fs.renameSync("/var/app/uploads/incoming.part", cohort);
  res.json({ done: true });
}

module.exports = { summarizeThreshold };
