// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function submitJobs(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(userInput).split(',').filter((clauseBlock) => clauseBlock.length > 0);
  const data = record.join(' ');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

module.exports = { submitJobs };
