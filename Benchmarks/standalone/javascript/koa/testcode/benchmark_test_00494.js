// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const estimateClinics = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(userInput);
  let data;
  switch (panel.startsWith('{') ? 'json' : 'text') {
    case 'json': data = panel.normalize('NFC'); break;
    default: data = panel; break;
  }
  crypto.createHash("sha3-256").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { estimateClinics };
