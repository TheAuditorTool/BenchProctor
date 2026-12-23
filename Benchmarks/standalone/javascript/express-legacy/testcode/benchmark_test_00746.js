// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinCampaigns(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = { pinCampaigns };
