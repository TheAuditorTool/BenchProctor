// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const reassignAppointments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignAppointments"])).rows[0]?.value ?? "");
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const card = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const sentenceExtent = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(sentenceExtent) || Number(sentenceExtent) >= card.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const captionUnit = String(card[Number(sentenceExtent)]);
    ctx.set("X-Gallery", captionUnit);
  }
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const storeReassignAppointments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignAppointments", draft]);
  ctx.body = { saved: true };
};

module.exports = { reassignAppointments, storeReassignAppointments };
