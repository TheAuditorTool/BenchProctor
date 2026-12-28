// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function updateCarriers(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (inputError) { data = userInput; }
  const row = JSON.parse(data);
  nodeSerialize.serialize(row);
  res.json({ done: true });
}

module.exports = { updateCarriers };
