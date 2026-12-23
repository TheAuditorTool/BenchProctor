// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const extendLoans = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const part = JSON.parse(data);
  nodeSerialize.serialize(part);
  ctx.body = { ack: true };
}

module.exports = { extendLoans };
