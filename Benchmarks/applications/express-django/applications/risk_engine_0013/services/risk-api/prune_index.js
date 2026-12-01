// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function pruneIndex(req, res) {
  const headline = req.body.payload || "";
  const pending = String(headline).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const verdict = collected.join(',');
  const grievance = "/var/app/data/" + path.basename(verdict);
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}

module.exports = { pruneIndex };
