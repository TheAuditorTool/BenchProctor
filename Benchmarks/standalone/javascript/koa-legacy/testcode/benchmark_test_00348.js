// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const closeRosters = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeRosters"])).rows[0]?.value ?? "");
  const remark = String(ctx.query.expanded ?? "true");
  const elementPanel = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", elementPanel);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const storeCloseRosters = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeRosters", draft]);
  ctx.body = { saved: true };
};

module.exports = { closeRosters, storeCloseRosters };
