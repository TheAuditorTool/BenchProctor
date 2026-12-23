// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

async function enrichDelivery(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const bulletin = nodeUtil.format("%s", tagline);
  const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  http.get(subject);
  res.json({ done: true });
}

module.exports = { enrichDelivery };
