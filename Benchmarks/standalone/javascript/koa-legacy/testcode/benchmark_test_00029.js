// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

const unlockVouchers = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = zlib.crc32(String(userInput)).toString(16);
  ctx.body = { fingerprint }; return;
}

module.exports = { unlockVouchers };
