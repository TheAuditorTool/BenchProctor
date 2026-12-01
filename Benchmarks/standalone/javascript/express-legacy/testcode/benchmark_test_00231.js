// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00231(req, res) {
  const userInput = req.body.payload || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00231 };
