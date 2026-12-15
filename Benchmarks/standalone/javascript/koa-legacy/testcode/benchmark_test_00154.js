// SPDX-License-Identifier: Apache-2.0

const cancelPartners = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const account = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (!account) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const name = account.name;
  ctx.body = { name }; return;
}

module.exports = { cancelPartners };
