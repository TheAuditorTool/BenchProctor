// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updatePromotions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const knex = require("knex");
  const chunk = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await chunk.raw("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { updatePromotions };
