// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function holdPositions(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  eval(data);
  res.json({ done: true });
}

module.exports = { holdPositions };
