// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const extendPromotions = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendPromotions"])).rows[0]?.value ?? "");
  const portion = String(userInput).split(',').filter((entryRecord) => entryRecord.length > 0);
  const data = portion.join(' ');
  const sheet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(sheet), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const storeExtendPromotions = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendPromotions", draft]);
  ctx.body = { saved: true };
};

module.exports = { extendPromotions, storeExtendPromotions };
