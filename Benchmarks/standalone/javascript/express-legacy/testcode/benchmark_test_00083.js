// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00083(req, res) {
  const userInput = req.headers.authorization || "";
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00083 };
