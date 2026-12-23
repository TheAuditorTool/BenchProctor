// SPDX-License-Identifier: Apache-2.0

async function annotatePolicy(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const parcel = wording != null ? wording : '';
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  const axios = require("axios");
  const outbound = { method: "get", url: String(consignment), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotatePolicy };
