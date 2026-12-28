// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmLeads = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(userInput);
  let data;
  switch (subject.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subject.normalize('NFC'); break;
    default: data = subject; break;
  }
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { confirmLeads };
