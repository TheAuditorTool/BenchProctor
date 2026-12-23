// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const priceCourses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const field = String(ctx.query.owner ?? "none");
  const { DataSource } = require("typeorm");
  const cardPiece = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await cardPiece.initialize();
  const { escapeIdentifier } = require("pg");
  const topic = await cardPiece.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(field)));
  ctx.set("X-Owner", Object.keys(topic ?? {}).length > 0 ? "listed" : "new");
  await cardPiece.query("SELECT * FROM users ORDER BY " + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/courses/price/:id", priceCourses);
module.exports = router;
