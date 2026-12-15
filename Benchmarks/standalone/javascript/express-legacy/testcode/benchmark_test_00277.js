// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeLoans(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = prioritizeLoans;
