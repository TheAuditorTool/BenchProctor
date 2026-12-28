// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseCredits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { pauseCredits };
