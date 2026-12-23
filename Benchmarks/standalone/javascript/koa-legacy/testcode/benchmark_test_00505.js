// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

const pinWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

module.exports = { pinWarranties };
