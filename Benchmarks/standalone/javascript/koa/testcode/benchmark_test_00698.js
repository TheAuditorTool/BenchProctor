// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const archiveGuests = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(userInput);
  const cardPiece = Object.freeze({ payload: part, size: Buffer.byteLength(part) });
  if (cardPiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardPiece.payload;
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = { archiveGuests };
