// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00218(req, res) {
  const userInput = req.headers.authorization || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00218 };
