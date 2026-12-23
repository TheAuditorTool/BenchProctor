// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const submitPayments = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  const noteLot = crypto.getCipherInfo(String(data));
  if (!noteLot) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const field = noteLot.keyLength;
  ctx.body = { keyLength: field }; return;
}

module.exports = { submitPayments };
