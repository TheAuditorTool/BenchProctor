// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function rotateCheckpoint(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const chunks = [];
  chunks.push(String(notice));
  const verdict = chunks.join("");
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { rotateCheckpoint };
