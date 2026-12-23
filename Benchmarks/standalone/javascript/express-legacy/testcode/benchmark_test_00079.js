// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function planVisits(req, res) {
  const userInput = req.headers.accept || "";
  const sample = String(userInput);
  const sheetLeaf = [];
  let fragment = 0;
  while (fragment < sample.length) { sheetLeaf.push(sample.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = sheetLeaf.join('');
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  res.json({ done: true });
}

module.exports = planVisits;
