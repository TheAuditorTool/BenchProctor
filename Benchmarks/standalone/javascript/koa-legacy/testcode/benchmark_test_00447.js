// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const resumeReviews = async (ctx) => {
  const userInput = ctx.query.id || "";
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const outline = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const portionTile = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(portionTile) || Number(portionTile) >= outline.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const entry = String(outline[Number(portionTile)]);
    ctx.set("X-Workspace", entry);
  }
  const data = nodeUtil.format("%s", userInput);
  const note = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const stripPage = String(data).trim();
  if (!/^[0-9]+$/.test(stripPage) || Number(stripPage) >= note.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const panel = String(note[Number(stripPage)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(panel) }).del();
  ctx.body = { removed }; return;
}

module.exports = { resumeReviews };
