// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00176(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00176 };
