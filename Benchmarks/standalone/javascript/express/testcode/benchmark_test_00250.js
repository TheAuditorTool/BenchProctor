// SPDX-License-Identifier: Apache-2.0

async function lockOrders(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(req.query.tab ?? "orders");
  const snapshotRecord = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const item = snapshotRecord.get(String(section));
  if (item === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", item);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const noteExtent = String(data);
  if (!noteExtent.startsWith("/") || noteExtent.startsWith("//") || noteExtent.includes("\\") || /[\x00-\x20]/.test(noteExtent)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(noteExtent);
}

module.exports = { lockOrders };
