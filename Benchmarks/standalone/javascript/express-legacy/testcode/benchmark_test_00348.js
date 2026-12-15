// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeShipments(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = { prioritizeShipments };
