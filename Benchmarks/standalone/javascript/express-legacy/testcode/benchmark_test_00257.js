// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function priceTimesheets(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { priceTimesheets };
