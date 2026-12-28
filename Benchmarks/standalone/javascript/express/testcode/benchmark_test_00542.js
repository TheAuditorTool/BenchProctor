// SPDX-License-Identifier: Apache-2.0

async function batchChannels(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.tab ?? "orders");
  const draftRow = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const detail = draftRow.get(String(record));
  if (detail === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", detail);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  res.redirect(data);
}

module.exports = { batchChannels };
