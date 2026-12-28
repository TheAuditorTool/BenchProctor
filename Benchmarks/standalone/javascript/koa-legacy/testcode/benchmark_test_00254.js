// SPDX-License-Identifier: Apache-2.0

const finalizePlans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const quote = String(ctx.query.compact ?? "false");
  const extentLine = ["true", "1", "yes", "on"].includes(String(quote).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", extentLine);
  const phrase = [];
  const collectCard = (detail) => { phrase.push(detail); };
  String(userInput).split("\n").forEach(collectCard);
  const data = phrase.join("\n");
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { finalizePlans };
