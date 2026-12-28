// SPDX-License-Identifier: Apache-2.0

async function suspendForecasts(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = new Map([["value", String(userInput)]]);
  const data = fragment.get("value") ?? "";
  const recordSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const snapshot = { method: "get", url: String(recordSlip), timeout: 5000, maxRedirects: 0 };
  await axios.request(snapshot);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/forecasts/suspend").post(suspendForecasts);
};
