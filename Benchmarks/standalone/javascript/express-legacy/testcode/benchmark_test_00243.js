// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergePatients(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(userInput).split(',').filter((draftTile) => draftTile.length > 0);
  const data = sentence.join(' ');
  const detail = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.session.data = String(detail);
  res.json({ done: true });
}

module.exports = mergePatients;
