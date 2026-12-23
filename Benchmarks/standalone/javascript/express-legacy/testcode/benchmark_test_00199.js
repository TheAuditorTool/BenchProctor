// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function scheduleEstimates(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  http.get(data);
  res.json({ done: true });
}

module.exports = { scheduleEstimates };
