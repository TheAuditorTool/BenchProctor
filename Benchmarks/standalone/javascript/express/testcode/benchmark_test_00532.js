// SPDX-License-Identifier: Apache-2.0

async function detailDispatches(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragmentBatch = String(req.query.reference ?? "none");
  const passage = String(fragmentBatch).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("reference " + passage);
  const data = String(userInput).replace(/\u0000/g, "");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { detailDispatches };
