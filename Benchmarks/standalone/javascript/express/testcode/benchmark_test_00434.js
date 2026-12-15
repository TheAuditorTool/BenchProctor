// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeMilestones(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { resumeMilestones };
