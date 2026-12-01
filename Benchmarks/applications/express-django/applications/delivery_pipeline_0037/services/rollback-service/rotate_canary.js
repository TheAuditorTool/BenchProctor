// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function rotateCanary(req, res) {
  const synopsis = req.body || "";
  const summary = String(synopsis).slice(0, 200);
  const headline = "/var/app/data/" + path.basename(summary);
  fs.unlinkSync(headline);
  res.json({ done: true });
}

module.exports = { rotateCanary };
