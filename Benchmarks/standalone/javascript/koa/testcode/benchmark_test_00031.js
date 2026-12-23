// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

const notifyPayments = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = [];
  for (const postingRow of String(userInput).split(',')) { if (postingRow !== '') { block.push(postingRow); } }
  const data = block.join(',');
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

module.exports = { notifyPayments };
