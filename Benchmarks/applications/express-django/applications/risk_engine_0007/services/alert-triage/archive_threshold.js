// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function archiveThreshold(req, res) {
  const headline = req.body || "";
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const verdict = tokens.join(' ');
  const grievance = "/var/app/data/" + path.basename(verdict);
  fs.unlinkSync(grievance);
  res.json({ done: true });
}

module.exports = { archiveThreshold };
