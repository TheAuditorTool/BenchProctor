// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const restoreWorkorders = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const digest = crypto.hash("blake2b512", String(userInput));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = { restoreWorkorders };
