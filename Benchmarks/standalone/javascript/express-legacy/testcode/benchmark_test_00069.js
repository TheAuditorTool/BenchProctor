// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function showVehicles(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = showVehicles;
