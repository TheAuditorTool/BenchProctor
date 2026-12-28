// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateAsset(req, res) {
  const paragraph = req.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const montage = trim(paragraph);
  fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { rotateAsset };
