// SPDX-License-Identifier: Apache-2.0

async function compactSummary(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const memo = String(citation).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  await axios.head(String(memo), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { compactSummary };
