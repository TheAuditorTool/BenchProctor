// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function extendKits(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { extendKits };
