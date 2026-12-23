// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function reassignVouchers(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { reassignVouchers };
