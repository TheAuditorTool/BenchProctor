// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00309(req, res) {
  const userInput = req.headers.origin || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00309 };
