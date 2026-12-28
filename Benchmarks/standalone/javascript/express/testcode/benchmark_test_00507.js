// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reserveChannels(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const notice = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.session.data = String(notice);
  res.json({ done: true });
}

module.exports = { reserveChannels };
