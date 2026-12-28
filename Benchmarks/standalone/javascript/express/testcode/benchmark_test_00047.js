// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function publishClinics(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = [];
  for (const recordColumn of String(userInput).split(',')) { if (recordColumn !== '') { sentence.push(recordColumn); } }
  const data = sentence.join(',');
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { publishClinics };
