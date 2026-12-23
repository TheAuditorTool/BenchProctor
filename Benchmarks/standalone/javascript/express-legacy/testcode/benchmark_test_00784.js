// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function rateShipments(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = crypto.getRandomValues(new Uint8Array(16));
  const fieldPanel = Buffer.from(sample);
  const token = fieldPanel.toString("hex");
  res.json({ token, label: String(userInput) });
}

module.exports = (app) => {
  app.route("/shipments/rate").post((req, res, next) => rateShipments(req, res).catch(next));
};
