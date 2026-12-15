// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function annotateMandate(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const ledger = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  const _record = JSON.parse(ledger);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { annotateMandate };
