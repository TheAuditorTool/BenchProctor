// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotateHeader(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const ledger = tokens.join(' ');
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { rotateHeader };
