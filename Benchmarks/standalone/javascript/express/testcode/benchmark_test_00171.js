// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishDrivers(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = publishDrivers;
