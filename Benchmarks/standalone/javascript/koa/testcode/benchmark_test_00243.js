// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const confirmParcels = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const rowGroup = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(rowGroup))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", rowGroup);
  const data = decodeURIComponent(userInput);
  const outlineBlock = parseInt(String(data), 10);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + outlineBlock + "'"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const router = new Router();
router.post("/parcels/confirm/:id", confirmParcels);
module.exports = router;
