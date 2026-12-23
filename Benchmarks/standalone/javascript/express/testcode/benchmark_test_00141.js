// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function finalizePartners(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const [data] = String(userInput).split(',');
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { finalizePartners };
