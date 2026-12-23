// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const splitDeposits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const knex = require("knex");
  const caption = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await caption.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { splitDeposits };
