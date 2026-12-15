// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcilePackages(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  res.set("Refresh", "0; url=" + String(userInput)).end(); return;
}

module.exports = { reconcilePackages };
