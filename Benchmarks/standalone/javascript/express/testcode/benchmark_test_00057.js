// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00057(req, res) {
  const userInput = req.body || "";
  const data = Buffer.from(userInput, "base64").toString();
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { BenchmarkTest00057 };
