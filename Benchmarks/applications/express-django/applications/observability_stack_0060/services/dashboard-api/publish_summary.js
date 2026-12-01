// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishSummary(req, res) {
  const memo = req.body || "";
  const cohort = String(memo).slice(0, 200);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(cohort)) { res.status(403).json({error:"forbidden"}); return; }
  const gauge = "/var/app/data/" + cohort;
  const fileContent = fs.readFileSync(gauge, "utf8");
  res.send(fileContent);
}

module.exports = { publishSummary };
