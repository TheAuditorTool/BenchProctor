// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function batchDispatches(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(processed));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/dispatches/batch").post(batchDispatches);
};
