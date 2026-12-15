// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function publishReservation(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const restock = nodeUtil.format("%s", notice);
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  const axios = require("axios");
  const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { publishReservation };
