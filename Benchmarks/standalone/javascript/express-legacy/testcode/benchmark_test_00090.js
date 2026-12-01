// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00090(req, res) {
  const userInput = req.query.id || "";
  const data = decodeURIComponent(userInput);
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00090 };
