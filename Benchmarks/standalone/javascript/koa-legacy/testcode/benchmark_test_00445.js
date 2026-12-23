// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const detailTransfers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(userInput)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = detailTransfers;
