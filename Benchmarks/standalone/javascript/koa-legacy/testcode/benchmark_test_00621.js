// SPDX-License-Identifier: Apache-2.0

const mergeContacts = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const outline = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const sheetLot = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(sheetLot) || Number(sheetLot) >= outline.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const record = String(outline[Number(sheetLot)]);
    ctx.set("X-Gallery", record);
  }
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(userInput)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { mergeContacts };
