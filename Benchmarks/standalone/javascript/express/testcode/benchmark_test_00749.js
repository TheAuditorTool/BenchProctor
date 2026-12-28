// SPDX-License-Identifier: Apache-2.0

async function publishPositions(req, res) {
  const userInput = req.body || "";
  const quote = new Map([["value", String(userInput)]]);
  const data = quote.get("value") ?? "";
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { publishPositions };
