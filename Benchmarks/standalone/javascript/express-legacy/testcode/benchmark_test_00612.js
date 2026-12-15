// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function closeAssets(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  eval(data);
  res.json({ done: true });
}

module.exports = closeAssets;
