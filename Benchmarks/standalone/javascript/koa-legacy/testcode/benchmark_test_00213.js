// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const publishChannels = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceException) { data = userInput; }
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = publishChannels;
