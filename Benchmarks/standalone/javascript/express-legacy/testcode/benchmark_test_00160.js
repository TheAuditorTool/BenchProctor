// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function BenchmarkTest00160(req, res) {
  const userInput = req.headers.origin || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00160 };
