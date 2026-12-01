// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00224(req, res) {
  const userInput = req.params.id || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { BenchmarkTest00224 };
