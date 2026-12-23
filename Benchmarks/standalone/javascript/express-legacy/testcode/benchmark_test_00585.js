// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function splitLeases(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Secure-currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { splitLeases };
