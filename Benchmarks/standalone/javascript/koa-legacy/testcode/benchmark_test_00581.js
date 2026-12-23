// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const tallyTeams = async (ctx) => {
  const userInput = ctx.request.body || "";
  const topic = String(userInput);
  const textBlock = Object.freeze({ payload: topic, size: Buffer.byteLength(topic) });
  if (textBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textBlock.payload;
  const panel = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const outline = String(data).trim();
  if (!/^[0-9]+$/.test(outline) || Number(outline) >= panel.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const note = String(panel[Number(outline)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(note)]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/teams/tally", tallyTeams);
module.exports = router;
