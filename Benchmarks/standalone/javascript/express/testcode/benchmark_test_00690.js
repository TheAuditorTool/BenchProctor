// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function unlockLeases(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { unlockLeases };
