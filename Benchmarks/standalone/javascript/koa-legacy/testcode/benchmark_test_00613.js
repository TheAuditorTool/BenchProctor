// SPDX-License-Identifier: Apache-2.0

const settlePromotions = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const topicGroup = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(topicGroup))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", topicGroup);
  const knex = require("knex");
  const item = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await item.raw("SELECT * FROM users WHERE id = '" + userInput + "'");
  ctx.body = { ack: true };
}

module.exports = { settlePromotions };
