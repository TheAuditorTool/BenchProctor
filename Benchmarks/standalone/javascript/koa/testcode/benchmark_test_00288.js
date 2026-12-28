// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const publishJobs = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(userInput);
  const sentenceTile = [];
  let item = 0;
  while (item < extent.length) { sentenceTile.push(extent.slice(item, item + 4096)); item += 4096; }
  const data = sentenceTile.join('');
  const snapshot = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength: snapshot }; return;
}

module.exports = { publishJobs };
