// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00258(req, res) {
  const userInput = req.body?.variables?.input || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  eval(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00258 };
