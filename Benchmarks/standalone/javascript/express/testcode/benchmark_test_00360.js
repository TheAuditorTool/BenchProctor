// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00360(req, res) {
  const userInput = req.body?.payload || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00360 };
