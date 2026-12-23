// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const Router = require("@koa/router");

const confirmSeasons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(userInput);
  const sentenceBlock = [];
  let record = 0;
  while (record < summary.length) { sentenceBlock.push(summary.slice(record, record + 4096)); record += 4096; }
  const data = sentenceBlock.join('');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/confirm", confirmSeasons);
module.exports = router;
