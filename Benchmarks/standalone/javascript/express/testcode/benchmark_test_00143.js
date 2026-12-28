// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeCategories(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { resumeCategories };
