// SPDX-License-Identifier: Apache-2.0

const submitTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const phrase = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const cardRecord = String(data).trim();
  if (!/^[0-9]+$/.test(cardRecord) || Number(cardRecord) >= phrase.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const posting = String(phrase[Number(cardRecord)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(posting) }).del();
  ctx.body = { removed }; return;
}

module.exports = { submitTransfers };
