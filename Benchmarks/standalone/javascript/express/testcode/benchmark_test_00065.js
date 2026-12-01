// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00065(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00065 };
