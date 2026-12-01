// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00096(req, res) {
  const userInput = req.body?.variables?.input || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00096 };
