// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00254(req, res) {
  const userInput = req.params.id || "";
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00254 };
