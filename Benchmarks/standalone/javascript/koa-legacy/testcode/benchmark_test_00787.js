// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const listContracts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { listContracts };
