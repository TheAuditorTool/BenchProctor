// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

async function unlockAddresses(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.zoom ?? "1");
  const captionCard = parseFloat(String(record));
  res.set("X-Zoom", String(captionCard));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = { unlockAddresses };
