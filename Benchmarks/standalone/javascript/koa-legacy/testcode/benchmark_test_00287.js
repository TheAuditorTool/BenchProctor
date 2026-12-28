// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const reserveDevices = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveDevices"])).rows[0]?.value ?? "");
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const note = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const outlineRow = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(outlineRow) || Number(outlineRow) >= note.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const phrase = String(note[Number(outlineRow)]);
    ctx.set("X-Gallery", phrase);
  }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const storeReserveDevices = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveDevices", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/devices/reserve", reserveDevices);
router.post("/devices/reserve/draft", storeReserveDevices);
module.exports = router;
