// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const createCustomers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.hash("md5", String(userInput));
  ctx.body = { fingerprint }; return;
}

module.exports = { createCustomers };
