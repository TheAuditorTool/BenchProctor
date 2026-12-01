// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00173(req, res) {
  const userInput = req.params.id || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = emailMatch[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00173 };
