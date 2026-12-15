// SPDX-License-Identifier: Apache-2.0

async function rankPatients(req, res) {
  const userInput = req.body || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = rankPatients;
