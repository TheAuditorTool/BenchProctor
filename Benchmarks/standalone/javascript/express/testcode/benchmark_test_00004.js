// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00004(req, res) {
  const userInput = req.body?.payload || "";
  const data = String(userInput).slice(0, 200);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00004 };
