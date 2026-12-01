// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00042(req, res) {
  const userInput = req.body || "";
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00042 };
