// SPDX-License-Identifier: Apache-2.0

async function priceBids(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = new Map([["value", String(userInput)]]);
  const data = detail.get("value") ?? "";
  res.redirect(data);
}

module.exports = priceBids;
