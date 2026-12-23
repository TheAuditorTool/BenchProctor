// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const planOrders = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planOrders"])).rows[0]?.value ?? "");
  const panel = String(ctx.query.section ?? "general");
  const noticeStack = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(panel));
  ctx.set("X-Section", noticeStack);
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const storePlanOrders = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planOrders", draft]);
  ctx.body = { saved: true };
};

module.exports = planOrders;
module.exports.storePlanOrders = storePlanOrders;
