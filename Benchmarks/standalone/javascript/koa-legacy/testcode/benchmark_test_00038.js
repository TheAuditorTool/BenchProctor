// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");
const zod = require("zod");

const approveLeases = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { approveLeases };
