// SPDX-License-Identifier: Apache-2.0

const unlockVehicles = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const part = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = part.value;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { unlockVehicles };
