// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00332(req, res) {
  const userInput = req.body?.variables?.input || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00332 };
