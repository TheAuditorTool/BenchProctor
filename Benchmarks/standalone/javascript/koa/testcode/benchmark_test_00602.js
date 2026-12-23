// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const createDeliveries = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(userInput);
  let data;
  switch (posting.startsWith('{') ? 'json' : 'text') {
    case 'json': data = posting.normalize('NFC'); break;
    default: data = posting; break;
  }
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { createDeliveries };
