// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function collectSupplier(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  const _record = JSON.parse(backorder);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { collectSupplier };
