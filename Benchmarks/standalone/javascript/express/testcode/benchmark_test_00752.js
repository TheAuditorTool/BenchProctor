// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

async function prioritizeInspections(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(req.query.zoom ?? "1");
  const paragraphField = parseFloat(String(portion));
  res.set("X-Zoom", String(paragraphField));
  const data = nodeUtil.format("%s", userInput);
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = { prioritizeInspections };
