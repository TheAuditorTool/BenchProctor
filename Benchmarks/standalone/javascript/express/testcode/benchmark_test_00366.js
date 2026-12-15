// SPDX-License-Identifier: Apache-2.0

async function archiveSuppliers(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { archiveSuppliers };
