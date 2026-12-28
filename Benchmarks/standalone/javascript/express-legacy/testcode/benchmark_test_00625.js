// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function approveLessons(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  nodeSerialize.unserialize(userInput);
  res.json({ done: true });
}

module.exports = { approveLessons };
