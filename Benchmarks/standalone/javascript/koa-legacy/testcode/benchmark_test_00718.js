// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reserveReservations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  crypto.createHash("blake2b512").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { reserveReservations };
