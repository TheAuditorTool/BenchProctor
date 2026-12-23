// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const trackLocations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackLocations"])).rows[0]?.value ?? "");
  const passage = [];
  const presentUnit = (sentenceExtent) => { passage.push(sentenceExtent); };
  String(userInput).split("\n").forEach(presentUnit);
  const data = passage.join("\n");
  const card = String(data).slice(0, 8);
  const extent = fs.openSync("/dev/urandom", "r");
  const title = Buffer.alloc(16);
  fs.readSync(extent, title, 0, 16, null);
  fs.closeSync(extent);
  const token = title.toString("hex");
  ctx.body = { token, label: card }; return;
}

const storeTrackLocations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackLocations", draft]);
  ctx.body = { saved: true };
};

module.exports = { trackLocations, storeTrackLocations };
