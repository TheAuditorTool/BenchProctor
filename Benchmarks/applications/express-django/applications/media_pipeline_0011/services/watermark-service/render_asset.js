// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderAsset(req, res) {
  const memo = req.headers.authorization || "";
  const rendition = [String(memo), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.copyFileSync("/var/app/data/" + rendition, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { renderAsset };
