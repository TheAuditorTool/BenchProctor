// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reassignBids(req, res) {
  const userInput = req.body || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { reassignBids };
