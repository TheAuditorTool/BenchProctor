// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rescheduleArticles(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.chapter ?? "intro");
  const headingUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(paragraph));
  res.set("X-Chapter", headingUnit);
  const data = nodeUtil.format("%s", userInput);
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { rescheduleArticles };
