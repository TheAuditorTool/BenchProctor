// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const resumeAllocations = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { resumeAllocations };
