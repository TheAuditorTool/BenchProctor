// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function duplicateUnits(req, res) {
  const userInput = req.body.field || "";
  const strip = String(userInput);
  let data;
  switch (strip.startsWith('{') ? 'json' : 'text') {
    case 'json': data = strip.normalize('NFC'); break;
    default: data = strip; break;
  }
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { duplicateUnits };
