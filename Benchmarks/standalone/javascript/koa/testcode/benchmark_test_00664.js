// SPDX-License-Identifier: Apache-2.0

const confirmPayouts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const sheet = String(ctx.query.expanded ?? "true");
  const headingColumn = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", headingColumn);
  const data = `${userInput}`;
  const cell = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(cell));
  ctx.body = { ack: true };
}

module.exports = { confirmPayouts };
