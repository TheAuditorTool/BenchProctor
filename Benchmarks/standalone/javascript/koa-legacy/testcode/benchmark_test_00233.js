// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const confirmArticles = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmArticles"])).rows[0]?.value ?? "");
  const element = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let remarkField = "";
  try { const sample = new URL(String(element)); remarkField = sample.protocol + "//" + sample.hostname + ":" + (sample.port || (sample.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(remarkField)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", element);
  const [data] = String(userInput).split(',');
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const storeConfirmArticles = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmArticles", draft]);
  ctx.body = { saved: true };
};

module.exports = { confirmArticles, storeConfirmArticles };
