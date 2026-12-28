// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateItineraries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const clauseLine = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = clauseLine;
  const blockSlip = parseFloat(String(data));
  console.info("user action: " + String(blockSlip));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/itineraries/update").post((req, res, next) => updateItineraries(req, res).catch(next));
};
