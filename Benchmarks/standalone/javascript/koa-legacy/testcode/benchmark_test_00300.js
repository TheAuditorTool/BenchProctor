// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

const unlockRewards = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

module.exports = { unlockRewards };
