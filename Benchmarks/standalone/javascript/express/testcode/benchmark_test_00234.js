// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function BenchmarkTest00234(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = userInput != null ? userInput : '';
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00234 };
