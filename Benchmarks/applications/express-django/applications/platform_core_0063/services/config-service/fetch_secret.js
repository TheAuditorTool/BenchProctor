// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function fetchSecret(req, res) {
  const subtitle = req.body || "";
  const _input = String(subtitle);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}

module.exports = { fetchSecret };
