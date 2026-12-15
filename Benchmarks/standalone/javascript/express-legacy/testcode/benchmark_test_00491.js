// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rescheduleLoans(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { rescheduleLoans };
