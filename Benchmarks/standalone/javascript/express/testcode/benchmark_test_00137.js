// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00137(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00137 };
