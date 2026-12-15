// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function splitTours(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = (app) => {
  app.route("/tours/split").post(splitTours);
};
