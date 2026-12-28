// SPDX-License-Identifier: Apache-2.0

async function compactAsset(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const rendition = String(phrase).replace(/\u0000/g, "");
  res.send("<div>" + rendition + "</div>");
}

module.exports = { compactAsset };
