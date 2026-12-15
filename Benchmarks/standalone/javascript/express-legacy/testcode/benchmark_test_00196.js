// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function resumeTours(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { resumeTours };
