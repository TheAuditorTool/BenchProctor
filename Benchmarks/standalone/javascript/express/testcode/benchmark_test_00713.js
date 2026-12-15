// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function pricePurchases(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(processed);
  res.json({ done: true });
}

module.exports = { pricePurchases };
