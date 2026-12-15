// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function reopenVouchers(req, res) {
  const userInput = req.headers.authorization || "";
  const data = Buffer.from(userInput, "hex").toString();
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { reopenVouchers };
