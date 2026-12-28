// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reschedulePrograms(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  vm.runInNewContext(String(userInput), { Math });
  res.json({ done: true });
}

module.exports = { reschedulePrograms };
