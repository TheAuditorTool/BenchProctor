// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const approveCustomers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveCustomers"])).rows[0]?.value ?? "");
  const title = String(ctx.query.section ?? "general");
  const paragraphLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(title));
  ctx.set("X-Section", paragraphLine);
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  const detail = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(detail), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const storeApproveCustomers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveCustomers", draft]);
  ctx.body = { saved: true };
};

module.exports = { approveCustomers, storeApproveCustomers };
