// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00088(req, res) {
  const userInput = req.headers.origin || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { BenchmarkTest00088 };
