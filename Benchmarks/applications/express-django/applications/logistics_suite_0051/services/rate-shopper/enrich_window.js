// SPDX-License-Identifier: Apache-2.0

async function enrichWindow(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  let consignment;
  try { consignment = JSON.parse(caption).value || ""; }
  catch (e) { consignment = String(caption); }
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  const axios = require("axios");
  const outbound = { method: "get", url: String(parcel), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichWindow };
