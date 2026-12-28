// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function closeInvoices(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(req.query.widget ?? "account");
  const sectionStack = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const strip = sectionStack.get(String(posting));
  if (strip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", strip);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

const router = express.Router();
router.post("/close", closeInvoices);
module.exports = router;
