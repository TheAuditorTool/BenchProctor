// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00222(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00222 };
