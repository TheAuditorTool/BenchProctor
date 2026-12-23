// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const estimateLeases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(userInput);
  const draftLeaf = [];
  let sheet = 0;
  while (sheet < page.length) { draftLeaf.push(page.slice(sheet, sheet + 4096)); sheet += 4096; }
  const data = draftLeaf.join('');
  crypto.createHash("blake2b512").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { estimateLeases };
