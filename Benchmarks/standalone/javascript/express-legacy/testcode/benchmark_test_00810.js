// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function notifyTransfers(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(req.query.ratio ?? "0.5");
  const remarkRow = parseFloat(String(excerpt));
  res.set("X-Ratio", String(remarkRow));
  const phrase = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = phrase;
  const strip = parseFloat(String(data));
  vm.runInThisContext(String(strip));
  res.json({ done: true });
}

module.exports = { notifyTransfers };
