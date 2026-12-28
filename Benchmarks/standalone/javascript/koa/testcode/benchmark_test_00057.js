// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const prioritizeWarehouses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = userInput;
  const data = (piece && piece.length > 0) ? piece : 'default';
  const memoLine = String(ctx.query.city ?? "none");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const slot = drizzle({ client: new Database(":memory:") });
  const panel = '"' + String(memoLine).replace(/"/g, '""') + '"';
  const notice = await slot.all(sql.raw("SELECT id, name FROM users ORDER BY " + panel));
  ctx.set("X-City", Object.keys(notice ?? {}).length > 0 ? "listed" : "new");
  await slot.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = { prioritizeWarehouses };
