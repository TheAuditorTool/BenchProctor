// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function annotateBatch(req, res) {
  const snippet = req.headers.authorization || "";
  const _input = String(snippet);
  let note;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': note = _input.normalize('NFC'); break;
    default: note = _input; break;
  }
  const citation = "/var/app/data/" + path.basename(note);
  fs.copyFileSync(citation, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { annotateBatch };
