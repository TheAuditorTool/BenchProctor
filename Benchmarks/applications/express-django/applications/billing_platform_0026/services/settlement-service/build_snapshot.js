// SPDX-License-Identifier: Apache-2.0

async function buildSnapshot(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const remittance = lines.join("\n");
  const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  const axios = require("axios");
  const outbound = { method: "get", url: String(arrears), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildSnapshot };
