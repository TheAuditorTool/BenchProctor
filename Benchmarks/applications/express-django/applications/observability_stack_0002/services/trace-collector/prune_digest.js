// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function pruneDigest(req, res) {
  const headline = req.headers.accept || "";
  const [cohort] = String(headline).split(',');
  const gauge = "/var/app/data/" + path.basename(cohort);
  fs.writeFileSync(gauge, "data");
  res.json({ done: true });
}

module.exports = { pruneDigest };
