// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

async function BenchmarkTest00286(req, res) {
  const userInput = req.headers.host || "";
  const data = nodeUtil.format("%s", userInput);
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00286 };
