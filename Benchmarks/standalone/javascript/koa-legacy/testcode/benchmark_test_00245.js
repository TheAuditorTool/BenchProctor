// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const assignBadges = async (ctx) => {
  const userInput = ctx.params.id || "";
  const record = String(userInput).split(',').filter((sentenceBatch) => sentenceBatch.length > 0);
  const data = record.join(' ');
  const entry = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const topic = String(data).trim();
  if (!/^[0-9]+$/.test(topic) || Number(topic) >= entry.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const samplePiece = String(entry[Number(topic)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(samplePiece)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/badges/assign/:id", assignBadges);
module.exports = router;
