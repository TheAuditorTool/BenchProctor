// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const pauseVenues = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const digest = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = { pauseVenues };
