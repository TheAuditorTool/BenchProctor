// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateReviews(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = userInput;
  const data = (column && column.length > 0) ? column : 'default';
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { updateReviews };
