// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseRatings(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { pauseRatings };
