// SPDX-License-Identifier: Apache-2.0

const updateGrants = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const chunk = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
  const userInput = chunk.value;
  const segmentBlock = String(ctx.query.gallery ?? "");
  if (segmentBlock) {
    const strip = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const card = String(segmentBlock).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= strip.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const sheet = String(strip[Number(card)]);
    ctx.set("X-Gallery", sheet);
  }
  const slotBlock = String(userInput);
  const section = Object.freeze({ payload: slotBlock, size: Buffer.byteLength(slotBlock) });
  if (section.size > 1048576) { throw new RangeError("payload too large"); }
  const data = section.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = updateGrants;
