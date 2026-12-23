// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pinBranches = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const field = String(ctx.query.owner ?? "none");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const listingLine = drizzle({ client: new Database(":memory:") });
  const { escapeIdentifier } = require("pg");
  const listing = await listingLine.run(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(field))));
  ctx.set("X-Owner", Object.keys(listing ?? {}).length > 0 ? "listed" : "new");
  await listingLine.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = pinBranches;
