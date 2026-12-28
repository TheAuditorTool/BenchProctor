// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferBranches = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(userInput));
  ctx.body = { ack: true };
}

module.exports = { transferBranches };
