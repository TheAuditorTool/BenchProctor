// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function batchCarriers(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { batchCarriers };
