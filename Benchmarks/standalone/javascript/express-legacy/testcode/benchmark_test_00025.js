// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function BenchmarkTest00025(req, res) {
  const userInput = req.headers.authorization || "";
  const data = nodeUtil.format("%s", userInput);
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00025 };
