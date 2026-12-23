// SPDX-License-Identifier: Apache-2.0

async function resolveAllocation(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const parts = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const restock = parts.join(',');
  res.send(String(restock).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { resolveAllocation };
