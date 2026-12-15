// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function exportMacro(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const inquiry = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", tagline);
  const axios = require("axios");
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { exportMacro };
