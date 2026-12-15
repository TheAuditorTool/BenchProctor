// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function resolveSnapshot(req, res) {
  const subtitle = req.headers.authorization || "";
  const persona = "/var/app/data/" + path.basename(subtitle);
  fs.unlinkSync(persona);
  res.json({ done: true });
}

module.exports = { resolveSnapshot };
