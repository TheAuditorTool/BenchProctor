// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishHeader(req, res) {
  const synopsis = req.headers.referer || "";
  const _input = String(synopsis);
  let summary;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': summary = _input.normalize('NFC'); break;
    default: summary = _input; break;
  }
  const fileContent = fs.readFileSync("/var/app/data/" + summary, "utf8");
  res.send(fileContent);
}

module.exports = { publishHeader };
