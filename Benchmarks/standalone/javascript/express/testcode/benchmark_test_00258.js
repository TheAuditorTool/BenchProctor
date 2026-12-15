// SPDX-License-Identifier: Apache-2.0

async function reviewForecasts(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/forecasts/review").post(reviewForecasts);
};
