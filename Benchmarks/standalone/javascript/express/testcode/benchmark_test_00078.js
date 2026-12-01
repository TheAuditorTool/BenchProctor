// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00078(req, res) {
  const userInput = req.headers.origin || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00078 };
