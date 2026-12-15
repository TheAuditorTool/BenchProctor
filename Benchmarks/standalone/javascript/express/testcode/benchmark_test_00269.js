// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferFacilities(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { transferFacilities };
