// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function enrichReceipt(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const _record = JSON.parse(synopsis);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { enrichReceipt };
