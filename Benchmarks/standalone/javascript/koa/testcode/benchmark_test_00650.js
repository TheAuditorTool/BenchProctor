// SPDX-License-Identifier: Apache-2.0

const cancelDepartments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = userInput != null ? userInput : '';
  const sheet = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const sentenceTile = String(data).trim();
  if (!/^[0-9]+$/.test(sentenceTile) || Number(sentenceTile) >= sheet.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const strip = String(sheet[Number(sentenceTile)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(strip) }).del();
  ctx.body = { removed }; return;
}

module.exports = { cancelDepartments };
