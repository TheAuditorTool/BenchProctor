// SPDX-License-Identifier: Apache-2.0

const tallyEnrollments = async (ctx) => {
  const userInput = ctx.params.id || "";
  const quoteItem = String(ctx.query.include ?? "own");
  if (quoteItem === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", quoteItem === "all" ? "all" : "own");
  const data = String(userInput).split(",").map((text) => text.trim()).join(",");
  const section = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const postingCard = String(data).trim();
  if (!/^[0-9]+$/.test(postingCard) || Number(postingCard) >= section.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const draftField = String(section[Number(postingCard)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(draftField)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { tallyEnrollments };
