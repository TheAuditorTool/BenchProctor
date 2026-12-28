// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function normalizeLedger(req, res) {
  const synopsis = req.query.id || "";
  const _raw = synopsis;
  const summary = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.copyFileSync("/var/app/data/" + summary, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { normalizeLedger };
