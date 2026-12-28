// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function tallyAccounts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { tallyAccounts };
