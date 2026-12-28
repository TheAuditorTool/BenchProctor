// SPDX-License-Identifier: Apache-2.0

async function updatePayouts(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(req.query.expanded ?? "true");
  const paragraphField = ["true", "1", "yes", "on"].includes(String(passage).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", paragraphField);
  const excerptBatch = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerptBatch.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sheetField = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  eval(sheetField);
  res.json({ done: true });
}

module.exports = updatePayouts;
