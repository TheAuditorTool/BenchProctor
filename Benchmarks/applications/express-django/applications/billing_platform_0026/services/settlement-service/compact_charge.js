// SPDX-License-Identifier: Apache-2.0

async function compactCharge(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const remittance = lines.join("\n");
  const axios = require("axios");
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { compactCharge };
