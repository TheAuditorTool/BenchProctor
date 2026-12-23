// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const batchLeases = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const section = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(section);
  const userInput = section.value;
  const itemPanel = String(ctx.query.gallery ?? "");
  if (itemPanel) {
    const strip = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const card = String(itemPanel).trim();
    if (!/^[0-9]+$/.test(card) || Number(card) >= strip.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const sheet = String(strip[Number(card)]);
    ctx.set("X-Gallery", sheet);
  }
  const quoteUnit = String(userInput);
  const item = Object.freeze({ payload: quoteUnit, size: Buffer.byteLength(quoteUnit) });
  if (item.size > 1048576) { throw new RangeError("payload too large"); }
  const data = item.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/batch", batchLeases);
module.exports = router;
