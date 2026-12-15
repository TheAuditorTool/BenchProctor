// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reserveDeposits = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const fingerprint = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { reserveDeposits };
