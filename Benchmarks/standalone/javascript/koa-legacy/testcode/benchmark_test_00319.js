// SPDX-License-Identifier: Apache-2.0

const transferWarranties = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const element = userInput;
  const data = (element && element.length > 0) ? element : 'default';
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = transferWarranties;
