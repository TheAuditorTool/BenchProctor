// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const updateRatings = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateRatings"])).rows[0]?.value ?? "");
  const detailPanel = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(detailPanel))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", detailPanel);
  const rowSlip = [];
  rowSlip.push(String(userInput));
  const data = rowSlip.join("");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const storeUpdateRatings = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateRatings", draft]);
  ctx.body = { saved: true };
};

module.exports = { updateRatings, storeUpdateRatings };
