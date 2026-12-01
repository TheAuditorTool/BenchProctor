// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00023(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00023 };
