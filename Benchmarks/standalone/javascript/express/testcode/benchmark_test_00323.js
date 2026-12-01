// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00323(req, res) {
  const userInput = req.body?.field || "";
  const data = String(userInput).slice(0, 200);
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00323 };
