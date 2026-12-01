// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00077(req, res) {
  const userInput = req.query.id || "";
  const minstd = { state: (Date.now() % 2147483646) + 1, next() { this.state = (this.state * 48271) % 2147483647; return this.state; } };
  const token = minstd.next().toString(36) + minstd.next().toString(36) + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { BenchmarkTest00077 };
