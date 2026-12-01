// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00119(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  eval(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00119 };
