// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function verifyRoster(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const blurb = headline != null ? headline : '';
  nodeSerialize.unserialize(blurb);
  res.json({ done: true });
}

module.exports = { verifyRoster };
