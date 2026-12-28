// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const extendTickets = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(userInput);
  const titleRecord = [];
  let passage = 0;
  while (passage < snapshot.length) { titleRecord.push(snapshot.slice(passage, passage + 4096)); passage += 4096; }
  const data = titleRecord.join('');
  const item = crypto.getCipherInfo(String(data));
  if (!item) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const listing = item.keyLength;
  ctx.body = { keyLength: listing }; return;
}

module.exports = { extendTickets };
