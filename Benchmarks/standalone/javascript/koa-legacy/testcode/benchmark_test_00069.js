// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const closeCarts = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const ownedRecords = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const processed = String(ownedRecords[Number(position)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(processed) }).del();
  ctx.body = { removed }; return;
}

module.exports = { closeCarts };
