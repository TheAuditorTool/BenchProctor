// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const trackPositions = async (ctx) => {
  const userInput = ctx.query.id || "";
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const entry = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const passagePanel = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(passagePanel) || Number(passagePanel) >= entry.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const outline = String(entry[Number(passagePanel)]);
    ctx.set("X-Workspace", outline);
  }
  const data = nodeUtil.format("%s", userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { trackPositions };
