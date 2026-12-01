// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00186(req, res) {
  const userInput = req.params.id || "";
  const [data] = String(userInput).split(',');
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00186 };
