// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const unlockTimesheets = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const knex = require("knex");
  const row = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await row.select("id", "name").from("users").whereRaw("name = ?", [userInput]);
  ctx.body = { ack: true };
}

module.exports = { unlockTimesheets };
