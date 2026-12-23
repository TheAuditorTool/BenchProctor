// SPDX-License-Identifier: Apache-2.0

const pausePackages = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const outline = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const captionLeaf = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(captionLeaf) || Number(captionLeaf) >= outline.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const entry = String(outline[Number(captionLeaf)]);
    ctx.set("X-Gallery", entry);
  }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(userInput)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { pausePackages };
