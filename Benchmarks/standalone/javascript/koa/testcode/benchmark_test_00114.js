// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

const archiveListings = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = { archiveListings };
