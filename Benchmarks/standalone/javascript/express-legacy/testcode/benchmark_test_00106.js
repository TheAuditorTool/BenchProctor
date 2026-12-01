// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00106(req, res) {
  const userInput = req.headers.authorization || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = emailMatch[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00106 };
