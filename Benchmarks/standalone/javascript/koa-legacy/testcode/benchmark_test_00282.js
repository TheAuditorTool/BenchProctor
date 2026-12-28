// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const transferBids = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const listingStack = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const textExtent = String(userInput).trim();
  if (!/^[0-9]+$/.test(textExtent) || Number(textExtent) >= listingStack.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const captionBlock = String(listingStack[Number(textExtent)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(captionBlock)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { transferBids };
