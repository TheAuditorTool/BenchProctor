// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00114(req, res) {
  const userInput = req.headers.origin || "";
  const _coerced = parseFloat(String(userInput));
  const parsedNum = _coerced;
  req.session.data = String(parsedNum);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00114 };
