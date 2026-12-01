// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function BenchmarkTest00314(req, res) {
  const userInput = req.body?.variables?.input || "";
  net.connect(80, new URL(String(userInput)).hostname);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00314 };
