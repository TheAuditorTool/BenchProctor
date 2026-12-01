// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00159(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = emailMatch[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00159 };
