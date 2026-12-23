// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

const scheduleShipments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleShipments"])).rows[0]?.value ?? "");
  const section = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(section)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", section);
  const data = userInput != null ? userInput : '';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  ctx.body = page;
}

const storeScheduleShipments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleShipments", draft]);
  ctx.body = { saved: true };
};

module.exports = scheduleShipments;
module.exports.storeScheduleShipments = storeScheduleShipments;
