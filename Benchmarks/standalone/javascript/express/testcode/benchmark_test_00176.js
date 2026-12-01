// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00176(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00176 };
