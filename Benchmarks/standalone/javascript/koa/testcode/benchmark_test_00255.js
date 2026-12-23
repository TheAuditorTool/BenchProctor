// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

const submitLots = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitLots"])).rows[0]?.value ?? "");
  const column = String(ctx.query.compact ?? "false");
  const detailItem = ["true", "1", "yes", "on"].includes(String(column).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", detailItem);
  const extent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = extent;
  const topic = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(topic)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const storeSubmitLots = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitLots", draft]);
  ctx.body = { saved: true };
};

module.exports = { submitLots, storeSubmitLots };
