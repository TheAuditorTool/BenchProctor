// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00325(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = userInput != null ? userInput : '';
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00325 };
