// SPDX-License-Identifier: Apache-2.0

const detailPositions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { detailPositions };
