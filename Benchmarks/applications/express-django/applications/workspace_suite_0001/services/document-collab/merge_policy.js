// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function mergePolicy(req, res) {
  const passage = req.headers.authorization || "";
  const text = String(passage);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const heading = collected.join('');
  const blurb = "/var/app/data/" + path.basename(heading);
  fs.writeFileSync(blurb, "data");
  res.json({ done: true });
}

module.exports = { mergePolicy };
