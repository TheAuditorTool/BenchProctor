// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function collectCart(req, res) {
  const heading = req.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(heading).split(',')) { parts.push(token); }
  const voucher = parts.join(',');
  const fileContent = fs.readFileSync("/var/app/data/" + voucher, "utf8");
  res.send(fileContent);
}

module.exports = { collectCart };
