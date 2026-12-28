// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function cancelReservations(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sampleTile = String(req.query.ratio ?? "0.5");
  const outline = parseFloat(String(sampleTile));
  res.set("X-Ratio", String(outline));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const item = parseFloat(String(data));
  console.info("user action: " + String(item));
  res.json({ done: true });
}

module.exports = { cancelReservations };
