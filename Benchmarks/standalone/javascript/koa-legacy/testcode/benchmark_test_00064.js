// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const submitContracts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentenceStrip = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sentenceStrip;
  const rowPiece = JSON.parse(data);
  nodeSerialize.serialize(rowPiece);
  ctx.body = { ack: true };
}

module.exports = { submitContracts };
