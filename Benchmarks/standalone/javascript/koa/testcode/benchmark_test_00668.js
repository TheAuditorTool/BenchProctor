// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const Router = require("@koa/router");

const archiveForecasts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    ctx.set("X-Gallery", galleryProcessed);
  }
  const sample = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sample.value;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/archive", archiveForecasts);
module.exports = router;
