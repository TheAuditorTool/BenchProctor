// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

const scheduleVenues = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleVenues"])).rows[0]?.value ?? "");
  const topic = [];
  topic.push(String(userInput));
  const data = topic.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

const storeScheduleVenues = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleVenues", draft]);
  ctx.body = { saved: true };
};

module.exports = { scheduleVenues, storeScheduleVenues };
