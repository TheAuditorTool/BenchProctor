// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

const suspendContracts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = suspendContracts;
