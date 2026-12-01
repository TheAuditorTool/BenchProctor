// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00227(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  new Function("return (" + String(parsedNum) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00227 };
