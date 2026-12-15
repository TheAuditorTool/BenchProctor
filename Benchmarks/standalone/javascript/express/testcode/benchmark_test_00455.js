// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function activatePayouts(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { activatePayouts };
