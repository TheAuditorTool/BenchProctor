// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reopenPrices(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = reopenPrices;
