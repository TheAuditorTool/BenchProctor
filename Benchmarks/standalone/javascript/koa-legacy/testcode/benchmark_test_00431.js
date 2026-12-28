// SPDX-License-Identifier: Apache-2.0

const restoreDrivers = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const item = String(ctx.query.compact ?? "false");
  const phraseBlock = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", phraseBlock);
  const detail = [];
  const collectExtent = (record) => { detail.push(record); };
  String(userInput).split("\n").forEach(collectExtent);
  const data = detail.join("\n");
  const text = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(text));
  ctx.body = { ack: true };
}

module.exports = { restoreDrivers };
