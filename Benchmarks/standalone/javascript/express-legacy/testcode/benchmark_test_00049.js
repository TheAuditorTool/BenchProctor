// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function createPrices(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((content) => content.length > 0)[0] ?? "";
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { createPrices };
