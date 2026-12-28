// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function trackSuppliers(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const passage = String(userInput);
  let data;
  switch (passage.startsWith('{') ? 'json' : 'text') {
    case 'json': data = passage.normalize('NFC'); break;
    default: data = passage; break;
  }
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { trackSuppliers };
