// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function listPurchases(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(req.query.widget ?? "account");
  const recordLot = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const record = recordLot.get(String(posting));
  if (record === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", record);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const chunkColumn = String(data);
  if (!chunkColumn.startsWith("/") || chunkColumn.startsWith("//") || chunkColumn.includes("\\") || /[\x00-\x20]/.test(chunkColumn)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(chunkColumn)).end(); return;
}

module.exports = { listPurchases };
