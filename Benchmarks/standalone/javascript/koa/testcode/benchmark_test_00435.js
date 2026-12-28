// SPDX-License-Identifier: Apache-2.0

const resumeShifts = async (ctx) => {
  const userInput = ctx.params.id || "";
  const section = String(ctx.query.include ?? "own");
  if (section === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", section === "all" ? "all" : "own");
  const data = String(userInput).split(",").map((stripSheet) => stripSheet.trim()).join(",");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { resumeShifts };
