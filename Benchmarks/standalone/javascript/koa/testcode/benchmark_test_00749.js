// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const settleKits = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = new Map([["value", String(userInput)]]);
  const data = passage.get("value") ?? "";
  const pageColumn = JSON.parse(data);
  nodeSerialize.serialize(pageColumn);
  ctx.body = { ack: true };
}

module.exports = settleKits;
