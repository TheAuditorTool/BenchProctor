// SPDX-License-Identifier: Apache-2.0

async function prioritizeSegments(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(req.query.zoom ?? "1");
  const elementRow = parseFloat(String(segment));
  res.set("X-Zoom", String(elementRow));
  const data = String(userInput).split(",").map((quote) => quote.trim()).join(",");
  const entry = parseFloat(String(data));
  console.info("user action: " + String(entry));
  res.json({ done: true });
}

module.exports = prioritizeSegments;
