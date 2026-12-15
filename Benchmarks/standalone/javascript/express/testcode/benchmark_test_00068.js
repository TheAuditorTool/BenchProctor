// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenAccounts(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  eval(data);
  res.json({ done: true });
}

module.exports = { reopenAccounts };
