// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function BenchmarkTest00253(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = String(userInput).slice(0, 200);
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00253 };
