// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00021(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = `${userInput}`;
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00021 };
