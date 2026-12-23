// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const rescheduleVendors = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(userInput);
  let data;
  switch (snapshot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = snapshot.normalize('NFC'); break;
    default: data = snapshot; break;
  }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { rescheduleVendors };
