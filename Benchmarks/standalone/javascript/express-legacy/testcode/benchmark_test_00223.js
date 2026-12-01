// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00223(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  JSON.parse(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00223 };
