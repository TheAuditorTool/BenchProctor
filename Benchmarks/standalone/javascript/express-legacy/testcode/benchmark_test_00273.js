// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");

async function BenchmarkTest00273(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.format("%s", userInput);
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00273 };
