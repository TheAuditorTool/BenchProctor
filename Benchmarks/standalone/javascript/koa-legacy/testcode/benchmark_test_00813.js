// SPDX-License-Identifier: Apache-2.0

const priceTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(ctx.query.folder ?? "");
  if (posting) {
    const textBlock = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const quote = String(posting).trim();
    if (!/^[0-9]+$/.test(quote) || Number(quote) >= textBlock.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const card = String(textBlock[Number(quote)]);
    ctx.set("X-Folder", card);
  }
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { priceTransfers };
