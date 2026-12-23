// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reserveSuppliers(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(req.query.ratio ?? "0.5");
  const itemExtent = parseFloat(String(heading));
  res.set("X-Ratio", String(itemExtent));
  const subject = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = subject;
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = { reserveSuppliers };
