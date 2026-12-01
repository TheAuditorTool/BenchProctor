// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00290(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  eval(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00290 };
