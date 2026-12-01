// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00253(req, res) {
  const userInput = req.body?.payload || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00253 };
