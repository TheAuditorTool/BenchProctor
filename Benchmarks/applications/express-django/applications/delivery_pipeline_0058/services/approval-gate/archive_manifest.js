// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function archiveManifest(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const summary = /^([\s\S]*)$/.exec(String(footnote))[1];
  const _record = JSON.parse(summary);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { archiveManifest };
