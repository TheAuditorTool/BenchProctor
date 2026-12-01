// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00255(req, res) {
  const userInput = req.headers.origin || "";
  const [data] = String(userInput).split(',');
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = emailMatch[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00255 };
