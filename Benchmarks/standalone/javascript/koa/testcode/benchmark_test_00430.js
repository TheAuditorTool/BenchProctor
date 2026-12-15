// SPDX-License-Identifier: Apache-2.0

const notifyClaims = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(parsedNum));
  ctx.body = { ack: true };
}

module.exports = { notifyClaims };
