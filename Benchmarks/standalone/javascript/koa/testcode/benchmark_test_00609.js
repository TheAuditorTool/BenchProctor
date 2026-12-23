// SPDX-License-Identifier: Apache-2.0

const duplicateCredits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(userInput);
  let data;
  switch (sheet.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sheet.normalize('NFC'); break;
    default: data = sheet; break;
  }
  const detailExtent = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(detailExtent) + "\n");
  ctx.body = { ack: true };
}

module.exports = { duplicateCredits };
