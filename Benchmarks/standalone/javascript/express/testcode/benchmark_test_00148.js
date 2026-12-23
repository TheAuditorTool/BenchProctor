// SPDX-License-Identifier: Apache-2.0

async function reopenPayments(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(req.query.tab ?? "orders");
  const passageGroup = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const paragraph = passageGroup.get(String(listing));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", paragraph);
  const data = userInput != null ? userInput : '';
  const memo = String(data);
  if (!memo.startsWith("/") || memo.startsWith("//") || memo.includes("\\") || /[\x00-\x20]/.test(memo)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(memo)).end(); return;
}

module.exports = { reopenPayments };
