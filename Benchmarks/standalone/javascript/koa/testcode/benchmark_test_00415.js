// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const batchClaims = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = new Map([["value", String(userInput)]]);
  const data = content.get("value") ?? "";
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { batchClaims };
