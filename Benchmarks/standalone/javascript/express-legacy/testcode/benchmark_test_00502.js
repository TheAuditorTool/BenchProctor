// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reconcileBookings(req, res) {
  const userInput = req.body.field || "";
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = reconcileBookings;
