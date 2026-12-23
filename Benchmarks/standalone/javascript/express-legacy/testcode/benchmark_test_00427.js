// SPDX-License-Identifier: Apache-2.0

async function submitContacts(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(userInput);
  let data;
  switch (detail.startsWith('{') ? 'json' : 'text') {
    case 'json': data = detail.normalize('NFC'); break;
    default: data = detail; break;
  }
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { submitContacts };
