// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmPositions = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = confirmPositions;
