// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updateTasks = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = [];
  for (const columnBatch of String(userInput).split(',')) { if (columnBatch !== '') { note.push(columnBatch); } }
  const data = note.join(',');
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const knex = require("knex");
  const part = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await part.raw("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

module.exports = { updateTasks };
