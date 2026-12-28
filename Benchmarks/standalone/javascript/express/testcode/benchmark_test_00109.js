// SPDX-License-Identifier: Apache-2.0

async function batchReturns(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.parent ?? "/orders");
  const blockGroup = String(record);
  if (!blockGroup.startsWith("/") || blockGroup.startsWith("//") || blockGroup.includes("\\") || /[\x00-\x20]/.test(blockGroup)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", blockGroup);
  const data = userInput != null ? userInput : '';
  const sentenceEntry = String(data);
  if (!sentenceEntry.startsWith("/") || sentenceEntry.startsWith("//") || sentenceEntry.includes("\\") || /[\x00-\x20]/.test(sentenceEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(sentenceEntry)).end(); return;
}

module.exports = { batchReturns };
