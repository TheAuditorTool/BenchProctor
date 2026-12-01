// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00261(req, res) {
  const userInput = req.body?.multipart_field || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00261 };
