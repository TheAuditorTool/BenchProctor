// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function normalizeSummary(req, res) {
  const requestValue = req.body.field || "";
  const phrase = joi.string().validate(requestValue).value;
  const remittance = phrase != null ? phrase : '';
  res.send("<div>" + remittance + "</div>");
}

module.exports = { normalizeSummary };
