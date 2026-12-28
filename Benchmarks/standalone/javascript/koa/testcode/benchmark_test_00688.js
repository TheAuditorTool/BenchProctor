// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const confirmVehicles = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    ctx.set("X-Gallery", galleryProcessed);
  }
  const data = nodeUtil.format("%s", userInput);
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { confirmVehicles };
