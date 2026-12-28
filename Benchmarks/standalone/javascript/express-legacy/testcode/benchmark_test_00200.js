// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function suspendCarts(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const expandedParam = String(req.query.expanded ?? "true");
  const expandedProcessed = ["true", "1", "yes", "on"].includes(String(expandedParam).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", expandedProcessed);
  const phrase = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = phrase;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const paragraphSheet = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.runInThisContext(String(paragraphSheet));
  res.json({ done: true });
}

module.exports = { suspendCarts };
