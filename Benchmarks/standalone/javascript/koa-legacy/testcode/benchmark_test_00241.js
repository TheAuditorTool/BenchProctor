// SPDX-License-Identifier: Apache-2.0

const pinPayments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const column = [];
  for (const paragraphCard of String(userInput).split(',')) { if (paragraphCard !== '') { column.push(paragraphCard); } }
  const data = column.join(',');
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + sortColumn + " LIMIT 10); ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { pinPayments };
