// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const mergeBids = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = mergeBids;
