// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function finalizeTransfers(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.redirect(data);
}

module.exports = { finalizeTransfers };
