// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function reconcileDigest(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(paragraph);
  const _record = JSON.parse(persona);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { reconcileDigest };
