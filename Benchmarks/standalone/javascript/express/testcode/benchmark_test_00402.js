// SPDX-License-Identifier: Apache-2.0

async function reconcilePeriods(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(req.query.zoom ?? "1");
  const excerptPage = parseFloat(String(quote));
  res.set("X-Zoom", String(excerptPage));
  const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { reconcilePeriods };
