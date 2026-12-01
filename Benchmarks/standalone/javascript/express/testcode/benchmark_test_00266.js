// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00266(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = userInput != null ? userInput : '';
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00266 };
