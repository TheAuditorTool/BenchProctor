// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function tallyCarts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Secure-session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = nodeUtil.format("%s", userInput);
  res.cookie("__Secure-token", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { tallyCarts };
