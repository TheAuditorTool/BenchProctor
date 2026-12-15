// SPDX-License-Identifier: Apache-2.0

async function trackPayments(req, res) {
  const userInput = req.headers.accept || "";
  const data = userInput != null ? userInput : '';
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { trackPayments };
