// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const prioritizeArticles = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = clause;
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { prioritizeArticles };
