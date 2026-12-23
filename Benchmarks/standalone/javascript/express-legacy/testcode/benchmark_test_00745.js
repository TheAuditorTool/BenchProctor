// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateStores(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  function condenseExtent(sheet) { return String(sheet).normalize("NFC"); }
  const data = condenseExtent(userInput);
  res.cookie("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { rateStores };
