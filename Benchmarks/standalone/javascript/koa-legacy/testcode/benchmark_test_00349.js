// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const archiveBranches = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const clause = String(ctx.query.owner ?? "none");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const remarkSheet = drizzle(new Database(":memory:"));
  const item = await remarkSheet.get(sql`SELECT * FROM users WHERE id = ${clause}`);
  ctx.set("X-Owner", Object.keys(item ?? {}).length > 0 ? "listed" : "new");
  await remarkSheet.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = { archiveBranches };
