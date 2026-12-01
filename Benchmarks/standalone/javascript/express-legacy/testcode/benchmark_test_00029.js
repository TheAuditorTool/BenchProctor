// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00029(req, res) {
  const userInput = req.headers.origin || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = { BenchmarkTest00029 };
