// SPDX-License-Identifier: Apache-2.0

async function reconcileAssets(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  res.send("<div>" + data + "</div>");
}

module.exports = reconcileAssets;
