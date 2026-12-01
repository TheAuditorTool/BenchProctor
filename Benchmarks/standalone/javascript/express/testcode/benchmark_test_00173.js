// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00173(req, res) {
  const userInput = req.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00173 };
