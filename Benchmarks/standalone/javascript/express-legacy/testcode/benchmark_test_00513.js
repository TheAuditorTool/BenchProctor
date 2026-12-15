// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function prioritizePrescriptions(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { prioritizePrescriptions };
