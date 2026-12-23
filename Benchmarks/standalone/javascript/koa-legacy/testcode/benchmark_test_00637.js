// SPDX-License-Identifier: Apache-2.0

const reopenFacilities = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const panel = String(ctx.query.range ?? "own");
  if (panel === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", panel === "all" ? "all" : "own");
  const titlePanel = [];
  const regroupBlock = (record) => { titlePanel.push(record); };
  String(userInput).split("\n").forEach(regroupBlock);
  const data = titlePanel.join("\n");
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { reopenFacilities };
