// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00141(req, res) {
  const userInput = req.headers.referer || "";
  const data = `${userInput}`;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00141 };
