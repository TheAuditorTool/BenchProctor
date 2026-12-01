// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function resolveRoster(req, res) {
  const caption = req.query.id || "";
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const remittance = tokens.join(' ');
  const dunning = "/var/app/data/" + path.basename(remittance);
  fs.writeFileSync(dunning, "data");
  res.json({ done: true });
}

module.exports = { resolveRoster };
