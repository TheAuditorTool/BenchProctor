// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitLots = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const chunk = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const panelRecord = String(data).trim();
  if (!/^[0-9]+$/.test(panelRecord) || Number(panelRecord) >= chunk.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const section = String(chunk[Number(panelRecord)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(section)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { splitLots };
