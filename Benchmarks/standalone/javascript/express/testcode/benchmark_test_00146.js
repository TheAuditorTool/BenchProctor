// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00146(req, res) {
  const userInput = req.headers.authorization || "";
  new Function("return (" + String(userInput) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00146 };
