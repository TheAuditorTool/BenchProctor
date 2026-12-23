// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateBundle(req, res) {
  const memo = req.query.id || "";
  const _raw = memo;
  const subject = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.copyFileSync("/var/app/data/" + subject, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { rotateBundle };
