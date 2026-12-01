// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function BenchmarkTest00041(req, res) {
  const userInput = req.body?.field || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00041 };
