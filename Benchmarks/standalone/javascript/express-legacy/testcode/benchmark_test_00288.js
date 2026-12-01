// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00288(req, res) {
  const userInput = req.headers.host || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00288 };
