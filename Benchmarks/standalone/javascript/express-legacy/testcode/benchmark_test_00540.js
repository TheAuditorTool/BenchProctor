// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function updateRatings(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panelColumn = JSON.parse(userInput);
  nodeSerialize.serialize(panelColumn);
  res.json({ done: true });
}

module.exports = updateRatings;
