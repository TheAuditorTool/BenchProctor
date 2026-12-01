// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00167(req, res) {
  const userInput = req.body.field || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  req.session.data = String(parsedNum);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00167 };
