// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const splitAllocations = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const knex = require("knex");
  const extent = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await extent.select("id", "name").from("users").whereRaw("name = '" + userInput + "'");
  ctx.body = { ack: true };
}

module.exports = splitAllocations;
