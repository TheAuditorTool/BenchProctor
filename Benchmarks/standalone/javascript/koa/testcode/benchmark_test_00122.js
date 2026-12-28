// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferOrders = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(notice)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", notice);
  const adaptRecord = (contentStack) => String(contentStack).trim();
  const data = adaptRecord(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const note = drizzle({ client: new Database(":memory:") });
  await note.all(sql`SELECT * FROM users WHERE id = ${data}`);
  ctx.body = { ack: true };
}

module.exports = transferOrders;
