// SPDX-License-Identifier: Apache-2.0

async function updateAssets(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = updateAssets;
