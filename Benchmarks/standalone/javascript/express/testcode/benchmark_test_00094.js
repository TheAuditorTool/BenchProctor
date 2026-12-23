// SPDX-License-Identifier: Apache-2.0

async function transferInvoices(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const content = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(content), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { transferInvoices };
