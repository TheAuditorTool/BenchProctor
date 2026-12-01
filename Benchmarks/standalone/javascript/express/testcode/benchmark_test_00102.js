// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00102(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00102 };
