// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinAllocations(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { pinAllocations };
