// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function priceReturns(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const panelPiece = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(panelPiece) + ");")();
  res.json({ done: true });
}

module.exports = { priceReturns };
