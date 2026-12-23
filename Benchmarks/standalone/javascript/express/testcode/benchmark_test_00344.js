// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");

async function tallyArticles(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(req.query.zoom ?? "1");
  const tileGroup = parseFloat(String(sentence));
  res.set("X-Zoom", String(tileGroup));
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = tallyArticles;
