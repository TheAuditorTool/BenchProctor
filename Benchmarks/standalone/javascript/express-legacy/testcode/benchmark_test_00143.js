// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function detailDiscounts(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const expandedParam = String(req.query.expanded ?? "true");
  const expandedProcessed = ["true", "1", "yes", "on"].includes(String(expandedParam).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", expandedProcessed);
  const text = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = text;
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = { detailDiscounts };
