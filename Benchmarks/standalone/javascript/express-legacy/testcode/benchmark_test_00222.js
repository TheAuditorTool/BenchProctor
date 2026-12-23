// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function cancelWarranties(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Secure-currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { cancelWarranties };
