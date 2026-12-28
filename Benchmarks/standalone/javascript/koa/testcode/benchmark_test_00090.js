// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const rankPartners = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankPartners"])).rows[0]?.value ?? "");
  const card = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(card)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", card);
  const stripBlock = [];
  for (const fragment of String(userInput).split(',')) { if (fragment !== '') { stripBlock.push(fragment); } }
  const data = stripBlock.join(',');
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const storeRankPartners = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankPartners", draft]);
  ctx.body = { saved: true };
};

module.exports = rankPartners;
module.exports.storeRankPartners = storeRankPartners;
