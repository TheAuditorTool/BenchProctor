// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function BenchmarkTest00272(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const [data] = String(userInput).split(',');
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInNewContext(String(parsedNum), { Math });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00272 };
