// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00053(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { BenchmarkTest00053 };
