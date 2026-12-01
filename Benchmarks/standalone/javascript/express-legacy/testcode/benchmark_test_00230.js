// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00230(req, res) {
  const userInput = req.body.payload || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00230 };
