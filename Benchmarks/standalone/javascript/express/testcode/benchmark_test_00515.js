// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveTerms(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(userInput).split(',').filter((pageUnit) => pageUnit.length > 0);
  const data = portion.join(' ');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + processed + "</div>");
}

module.exports = { archiveTerms };
